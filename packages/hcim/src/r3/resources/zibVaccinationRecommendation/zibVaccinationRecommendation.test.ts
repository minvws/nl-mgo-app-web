import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type ImmunizationRecommendation } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import inputFhirData01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import inputFhirData02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import { zibVaccinationRecommendation } from './zibVaccinationRecommendation.js';

test('01: mgo-resource', async () => {
    const output = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    const uiSchema = zibVaccinationRecommendation.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    const schema = zibVaccinationRecommendation.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: summary with no recommendations', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    mgoResource.recommendation = [];
    const schema = zibVaccinationRecommendation.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    expect(schema.children).not.toContainEqual(
        expect.objectContaining({
            id: expect.stringMatching(/\.recommendation\.\d+$/),
        })
    );
});

test('01: summary without recommendations', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    mgoResource.recommendation = undefined;
    const schema = zibVaccinationRecommendation.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    expect(schema.children).not.toContainEqual(
        expect.objectContaining({
            id: expect.stringMatching(/\.recommendation\.\d+$/),
        })
    );
});

test('01: card', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    const card = zibVaccinationRecommendation.card(
        mgoResource,
        testSchemaContext({
            isSummary: true,
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card with vaccineCode text', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    const first = mgoResource.recommendation?.[0];
    if (first) {
        first.vaccineCode = {
            _type: 'codeableConcept',
            text: 'Test Vaccine',
            coding: [],
        };
    }
    const card = zibVaccinationRecommendation.card(
        mgoResource,
        testSchemaContext({
            isSummary: true,
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Test vaccine');
});

test('01: card without vaccineCode', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData01 as ImmunizationRecommendation
    );
    const first = mgoResource.recommendation?.[0];
    if (first) {
        first.vaccineCode = undefined;
    }
    const card = zibVaccinationRecommendation.card(
        mgoResource,
        testSchemaContext({
            isSummary: true,
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Vaccinatieadvies');
});

test('02: mgo-resource', async () => {
    const output = zibVaccinationRecommendation.parse(
        inputFhirData02 as ImmunizationRecommendation
    );
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('02: ui-schema', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData02 as ImmunizationRecommendation
    );
    const uiSchema = zibVaccinationRecommendation.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02: summary', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData02 as ImmunizationRecommendation
    );
    const schema = zibVaccinationRecommendation.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('02: card', async () => {
    const mgoResource = zibVaccinationRecommendation.parse(
        inputFhirData02 as ImmunizationRecommendation
    );
    const card = zibVaccinationRecommendation.card(
        mgoResource,
        testSchemaContext({
            isSummary: true,
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/02/card.snap.json');
});
