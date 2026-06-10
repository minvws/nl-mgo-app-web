import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type NutritionOrder } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import inputFHIRData01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import inputFHIRData02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import { zibNutritionAdvice } from './zibNutritionAdvice.js';

test('01: mgo-resource', async () => {
    const output = zibNutritionAdvice.parse(inputFHIRData01 as NutritionOrder);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData01 as NutritionOrder);
    const uiSchema = zibNutritionAdvice.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: ui-summary', async () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData01 as NutritionOrder);
    const schema = zibNutritionAdvice.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData01 as NutritionOrder);
    const card = zibNutritionAdvice.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card with empty diet type text uses coding display', () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData01 as NutritionOrder);
    mgoResource.oralDiet.type = [
        { _type: 'codeableConcept', text: '', coding: [{ display: 'Liquid diet' }] },
    ];
    const card = zibNutritionAdvice.card(mgoResource, testSchemaContext());
    expect(card.title).toBe('Liquid diet');
});

test('01: card without diet type falls back to i18n', () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData01 as NutritionOrder);
    mgoResource.oralDiet.type = undefined;
    const card = zibNutritionAdvice.card(mgoResource, testSchemaContext());
    expect(card.title).toBe('Voedingsadvies');
});

test('02: mgo-resource', async () => {
    const output = zibNutritionAdvice.parse(inputFHIRData02 as NutritionOrder);
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('02: ui-schema', async () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData02 as NutritionOrder);
    const uiSchema = zibNutritionAdvice.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02: ui-summary', async () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData02 as NutritionOrder);
    const schema = zibNutritionAdvice.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('02: card', async () => {
    const mgoResource = zibNutritionAdvice.parse(inputFHIRData02 as NutritionOrder);
    const card = zibNutritionAdvice.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/02/card.snap.json');
});
