import { expectHealthCareUiSchemaJson, expectJson, faker, testSchemaContext } from '$test';
import { type Immunization, type Medication } from '@minvws/mgo-fhir/r4';
import { fhirMessage } from '@minvws/mgo-intl/test/shared';
import { expect, test } from 'vitest';
import pharmaceuticalProductInput01 from '../immPharmaceuticalProduct/fixtures/01/fhir-resource.json' with { type: 'json' };
import { immPharmaceuticalProductR4 } from '../immPharmaceuticalProduct/immPharmaceuticalProduct.js';
import input01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import input02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import input03 from './fixtures/03/fhir-resource.json' with { type: 'json' };
import { r4ImmVaccinationEvent } from './immVaccinationEvent.js';
import { i18n } from './summary.js';

test('01 - mgo-resource', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input01 as Immunization);
    await expectJson(mgoResource).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01 - ui-schema', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input01 as Immunization);
    const uiSchema = r4ImmVaccinationEvent.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01 - summary', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input01 as Immunization);
    const pharmaceuticalProduct = immPharmaceuticalProductR4.parse(
        pharmaceuticalProductInput01 as Medication
    );
    const uiSchema = r4ImmVaccinationEvent.summary(
        mgoResource,
        testSchemaContext<'R4'>({
            isSummary: true,
            resources: [pharmaceuticalProduct],
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01 - summary - has a label even when there is no vaccine code', () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input01 as Immunization);
    mgoResource.vaccineCode = {
        _type: 'codeableConcept',
        text: faker.lorem.sentence(),
        coding: [
            {
                code: '4',
                display: undefined,
                system: 'urn:oid:2.16.840.1.113883.2.4.3.11.60.40.2.14.3.2',
            },
        ],
    };
    const uiSchema = r4ImmVaccinationEvent.summary(
        mgoResource,
        testSchemaContext({
            isSummary: true,
        })
    );
    expect(uiSchema.label).toBe(fhirMessage(i18n));
});

test('02 - mgo-resource', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input02 as Immunization);
    await expectJson(mgoResource).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('02 - ui-schema', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input02 as Immunization);
    const uiSchema = r4ImmVaccinationEvent.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02 - summary', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input02 as Immunization);
    const uiSchema = r4ImmVaccinationEvent.summary(
        mgoResource,
        testSchemaContext({
            isSummary: true,
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('03 - mgo-resource', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input03 as Immunization);
    await expectJson(mgoResource).toMatchFileSnapshot('./fixtures/03/mgo-resource.snap.json');
});

test('03 - ui-schema', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input03 as Immunization);
    const uiSchema = r4ImmVaccinationEvent.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/03/ui-schema.snap.json'
    );
});

test('03 - summary', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input03 as Immunization);
    const uiSchema = r4ImmVaccinationEvent.summary(
        mgoResource,
        testSchemaContext({
            isSummary: true,
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/03/summary.snap.json'
    );
});

test('01 - card', async () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input01 as Immunization);
    const card = r4ImmVaccinationEvent.card!(mgoResource, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('card - has a label even when there is no vaccine code', () => {
    const mgoResource = r4ImmVaccinationEvent.parse(input01 as Immunization);
    mgoResource.vaccineCode = undefined;
    const card = r4ImmVaccinationEvent.card!(mgoResource, testSchemaContext({ isSummary: true }));
    expect(card.title).toBe(fhirMessage(i18n));
});
