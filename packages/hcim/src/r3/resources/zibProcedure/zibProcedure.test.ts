import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Procedure } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import inputFhirData01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import inputFhirData02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import { zibProcedure } from './zibProcedure.js';

test('01: mgo-resource', async () => {
    const output = zibProcedure.parse(inputFhirData01 as Procedure);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibProcedure.parse(inputFhirData01 as Procedure);
    const uiSchema = zibProcedure.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: mgo-resource', async () => {
    const output = zibProcedure.parse(inputFhirData01 as Procedure);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: summary', async () => {
    const mgoResource = zibProcedure.parse(inputFhirData01 as Procedure);
    const uiSchema = zibProcedure.summary(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card`', async () => {
    const mgoResource = zibProcedure.parse(inputFhirData01 as Procedure);
    const card = zibProcedure.card(mgoResource, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card uses fallback when there is no code', () => {
    const mgoResource = zibProcedure.parse(inputFhirData01 as Procedure);
    mgoResource.code = undefined;
    const card = zibProcedure.card(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(mgoResource.id);
});

test('01: card uses fallback when there is no id', () => {
    const mgoResource = zibProcedure.parse(inputFhirData01 as Procedure);
    mgoResource.code = undefined;
    mgoResource.id = undefined;
    const card = zibProcedure.card(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual('');
});

test('02: mgo-resource', async () => {
    const output = zibProcedure.parse(inputFhirData02 as Procedure);
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('uiSchema returns the expected output 02', async () => {
    const mgoResource = zibProcedure.parse(inputFhirData02 as Procedure);
    const uiSchema = zibProcedure.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02: summary', async () => {
    const mgoResource = zibProcedure.parse(inputFhirData02 as Procedure);
    const uiSchema = zibProcedure.summary(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('02: card`', async () => {
    const mgoResource = zibProcedure.parse(inputFhirData02 as Procedure);
    const card = zibProcedure.card(mgoResource, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/02/card.snap.json');
});

test('02: card uses fallback when there is no code', () => {
    const mgoResource = zibProcedure.parse(inputFhirData02 as Procedure);
    mgoResource.code = undefined;
    const card = zibProcedure.card(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(mgoResource.id);
});

test('02: card uses fallback when there is no id', () => {
    const mgoResource = zibProcedure.parse(inputFhirData02 as Procedure);
    mgoResource.code = undefined;
    mgoResource.id = undefined;
    const card = zibProcedure.card(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual('');
});
