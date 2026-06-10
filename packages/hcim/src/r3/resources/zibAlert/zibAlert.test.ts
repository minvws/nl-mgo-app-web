import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Flag } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import inputFhirData01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibAlert } from './zibAlert.js';

test('01: mgo-resource', async () => {
    const output = zibAlert.parse(inputFhirData01 as Flag);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibAlert.parse(inputFhirData01 as Flag);
    const uiSchema = zibAlert.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const mgoResource = zibAlert.parse(inputFhirData01 as Flag);
    const schema = zibAlert.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const mgoResource = zibAlert.parse(inputFhirData01 as Flag);
    const card = zibAlert.card(mgoResource, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card uses fallback when there is no code', () => {
    const mgoResource = zibAlert.parse(inputFhirData01 as Flag);
    mgoResource.code = undefined;
    const card = zibAlert.card(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(mgoResource.id);
});

test('01: card uses fallback when there is no id', () => {
    const mgoResource = zibAlert.parse(inputFhirData01 as Flag);
    mgoResource.code = undefined;
    mgoResource.id = undefined;
    const card = zibAlert.card(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual('');
});
