import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import input from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibAlcoholUse } from './zibAlcoholUse.js';

test('01: mgo-resource', async () => {
    const output = zibAlcoholUse.parse(input as Observation);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibAlcoholUse.parse(input as Observation);
    const uiSchema = zibAlcoholUse.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: ui-summary', async () => {
    const mgoResource = zibAlcoholUse.parse(input as Observation);
    const schema = zibAlcoholUse.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: summary renders performer', () => {
    const mgoResource = zibAlcoholUse.parse(input as Observation);
    mgoResource.performer = [
        {
            _type: 'reference',
            reference: 'Practitioner/test-practitioner',
            display: 'Test Practitioner',
        },
    ];

    const schema = zibAlcoholUse.summary(mgoResource, testSchemaContext({ isSummary: true }));

    const performerGroup = schema.children.find(
        (group) => group.id === 'summary.r3.zib_alcohol_use.group_performer'
    );
    const performer = performerGroup?.children.find((child) => child.id === 'fhir.x.performer');

    expect(performer).toMatchObject({
        type: 'SINGLE_VALUE',
        value: { display: 'Test Practitioner' },
    });
});

test('01: card', async () => {
    const mgoResource = zibAlcoholUse.parse(input as Observation);
    const card = zibAlcoholUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card with code text', async () => {
    const mgoResource = zibAlcoholUse.parse(input as Observation);
    mgoResource.valueCodeableConcept = {
        _type: 'codeableConcept',
        text: 'Test Code',
        coding: [],
    };

    const card = zibAlcoholUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Test code');
});

test('01: card without value falls back to i18n', async () => {
    const mgoResource = zibAlcoholUse.parse(input as Observation);
    mgoResource.valueCodeableConcept = undefined;

    const card = zibAlcoholUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Alcohol gebruik');
});
