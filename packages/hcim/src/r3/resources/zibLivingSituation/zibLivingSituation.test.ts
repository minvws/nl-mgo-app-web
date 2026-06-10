import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import input from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibLivingSituation } from './zibLivingSituation.js';

test('01: mgo-resource', async () => {
    const output = zibLivingSituation.parse(input as Observation);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibLivingSituation.parse(input as Observation);
    const uiSchema = zibLivingSituation.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const mgoResource = zibLivingSituation.parse(input as Observation);
    const uiSchema = zibLivingSituation.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const mgoResource = zibLivingSituation.parse(input as Observation);
    const card = zibLivingSituation.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card without value codeable concept', async () => {
    const mgoResource = zibLivingSituation.parse(input as Observation);
    mgoResource.valueCodeableConcept = undefined;
    const card = zibLivingSituation.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Woonsituatie');
});
