import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import input from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibDrugUse } from './zibDrugUse.js';

test('01: mgo-resource', async () => {
    const output = zibDrugUse.parse(input as Observation);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    const uiSchema = zibDrugUse.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    const schema = zibDrugUse.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: summary renders performer', () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    mgoResource.performer = [
        {
            _type: 'reference',
            reference: 'Practitioner/test-practitioner',
            display: 'Test Practitioner',
        },
    ];

    const schema = zibDrugUse.summary(mgoResource, testSchemaContext({ isSummary: true }));

    const performerGroup = schema.children.find(
        (group) => group.id === 'summary.r3.zib_drug_use.group_performer'
    );
    const performer = performerGroup?.children.find((child) => child.id === 'fhir.x.performer');

    expect(performer).toMatchObject({
        type: 'SINGLE_VALUE',
        value: { display: 'Test Practitioner' },
    });
});

test('01: card', async () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    const card = zibDrugUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card with code text', async () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    if (mgoResource.component) {
        mgoResource.component.drugOrMedicationType = {
            valueCodeableConcept: {
                _type: 'codeableConcept',
                text: 'Test Code',
                coding: [],
            },
        };
    }

    const card = zibDrugUse.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Test code');
});

test('01: card without drug or medication falls back to i18n', async () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    if (mgoResource.component) {
        mgoResource.component.drugOrMedicationType = undefined;
    }

    const context = testSchemaContext({ organization: { name: 'test-organization' } });
    const card = zibDrugUse.card(mgoResource, context);
    expect(card.title).toBe('Drugs gebruik');
});

test('01: summary renders all routes and amounts', () => {
    const mgoResource = zibDrugUse.parse(input as Observation);
    if (mgoResource.component) {
        mgoResource.component.routeOfAdministration = [
            {
                valueCodeableConcept: {
                    _type: 'codeableConcept',
                    text: undefined,
                    coding: [{ code: 'oral', display: 'Oral', system: 'test' }],
                },
            },
            {
                valueCodeableConcept: {
                    _type: 'codeableConcept',
                    text: undefined,
                    coding: [{ code: 'nasal', display: 'Nasal', system: 'test' }],
                },
            },
        ];
        mgoResource.component.amount = [
            { valueString: { _type: 'string', value: 'twice a day' } },
            { valueString: { _type: 'string', value: 'once a week' } },
        ];
    }

    const schema = zibDrugUse.summary(mgoResource, testSchemaContext({ isSummary: true }));
    const defaultGroup = schema.children[0];

    const route = defaultGroup?.children.find(
        (child) =>
            child.id === 'r3.zib_drug_use.component.route_of_administration.value_codeable_concept'
    );
    const amount = defaultGroup?.children.find(
        (child) => child.id === 'r3.zib_drug_use.component.amount.value_string'
    );

    // One grouped entry per routeOfAdministration component (0..*).
    expect(route).toMatchObject({
        type: 'MULTIPLE_GROUPED_VALUES',
        value: [[{ code: 'oral' }], [{ code: 'nasal' }]],
    });
    // One value per amount component (0..*).
    expect(amount).toMatchObject({
        type: 'MULTIPLE_VALUES',
        value: [{ display: 'twice a day' }, { display: 'once a week' }],
    });
});
