import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Immunization } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import inputFhirData01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import inputFhirData02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import { zibVaccination } from './zibVaccination.js';

test('01: mgo-resource', async () => {
    const output = zibVaccination.parse(inputFhirData01 as Immunization);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData01 as Immunization);
    const uiSchema = zibVaccination.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData01 as Immunization);
    const schema = zibVaccination.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData01 as Immunization);
    const card = zibVaccination.card(
        mgoResource,
        testSchemaContext({ organization: { name: 'test-organization' } })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card without vaccineCode', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData01 as Immunization);
    mgoResource.vaccineCode = undefined;
    const card = zibVaccination.card(
        mgoResource,
        testSchemaContext({ organization: { name: 'test-organization' } })
    );
    expect(card.title).toBe('Vaccinatie');
});

test('02: mgo-resource', async () => {
    const output = zibVaccination.parse(inputFhirData02 as Immunization);
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('02: ui-schema', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData02 as Immunization);
    const uiSchema = zibVaccination.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02: summary', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData02 as Immunization);
    const schema = zibVaccination.summary(mgoResource, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('02: card', async () => {
    const mgoResource = zibVaccination.parse(inputFhirData02 as Immunization);
    const card = zibVaccination.card(
        mgoResource,
        testSchemaContext({ organization: { name: 'test-organization' } })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/02/card.snap.json');
});
