import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import input from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibTobaccoUse } from './zibTobaccoUse.js';

test('01: mgo-resource', async () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    await expectJson(mgoResource).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    const uiSchema = zibTobaccoUse.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: ui-summary', async () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    const schema = zibTobaccoUse.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: summary renders performer', () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    mgoResource.performer = [
        {
            _type: 'reference',
            reference: 'Practitioner/test-practitioner',
            display: 'Test Practitioner',
        },
    ];

    const schema = zibTobaccoUse.summary(mgoResource, testSchemaContext({ isSummary: true }));

    const performerGroup = schema.children.find(
        (group) => group.id === 'summary.r3.zib_tobacco_use.group_performer'
    );
    const performer = performerGroup?.children.find((child) => child.id === 'fhir.x.performer');

    expect(performer).toMatchObject({
        type: 'SINGLE_VALUE',
        value: { display: 'Test Practitioner' },
    });
});

test('01: card', async () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    const card = zibTobaccoUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card with code text', async () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    mgoResource.valueCodeableConcept = {
        _type: 'codeableConcept',
        text: 'Test Code',
        coding: [],
    };

    const card = zibTobaccoUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Test code');
});

test('01: card without value falls back to i18n', async () => {
    const mgoResource = zibTobaccoUse.parse(input as Observation);
    mgoResource.valueCodeableConcept = undefined;

    const card = zibTobaccoUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Tabak gebruik');
});
