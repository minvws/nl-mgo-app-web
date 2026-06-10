import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Patient } from '@minvws/mgo-fhir/r3';
import { fhirMessage } from '@minvws/mgo-intl/test/shared';
import { expect, test } from 'vitest';
import input01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import input02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import input03 from './fixtures/03/fhir-resource.json' with { type: 'json' };
import input04 from './fixtures/04/fhir-resource.json' with { type: 'json' };
import input05 from './fixtures/05/fhir-resource.json' with { type: 'json' };
import input06 from './fixtures/06/fhir-resource.json' with { type: 'json' };
import { nlCorePatient } from './nlCorePatient.js';

test('01: mgo-resource', async () => {
    const output = nlCorePatient.parse(input01 as Patient);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const output = nlCorePatient.parse(input01 as Patient);
    const zibUiSchema = nlCorePatient.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(zibUiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const output = nlCorePatient.parse(input01 as Patient);
    const uiSchema = nlCorePatient.summary(
        output,
        testSchemaContext({
            isSummary: true,
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('02: mgo-resource', async () => {
    const output = nlCorePatient.parse(input02 as Patient);
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('02: ui-schema', async () => {
    const output = nlCorePatient.parse(input02 as Patient);
    const zibUiSchema = nlCorePatient.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(zibUiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02: summary', async () => {
    const output = nlCorePatient.parse(input02 as Patient);
    const uiSchema = nlCorePatient.summary(
        output,
        testSchemaContext({
            isSummary: true,
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('03: mgo-resource', async () => {
    const output = nlCorePatient.parse(input03 as Patient);
    await expectJson(output).toMatchFileSnapshot('./fixtures/03/mgo-resource.snap.json');
});

test('03: ui-schema', async () => {
    const output = nlCorePatient.parse(input03 as Patient);
    const zibUiSchema = nlCorePatient.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(zibUiSchema).toMatchFileSnapshot(
        './fixtures/03/ui-schema.snap.json'
    );
});

test('03: summary', async () => {
    const output = nlCorePatient.parse(input03 as Patient);
    const uiSchema = nlCorePatient.summary(
        output,
        testSchemaContext({
            isSummary: true,
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/03/summary.snap.json'
    );
});

test('04: mgo-resource', async () => {
    const output = nlCorePatient.parse(input04 as Patient);
    await expectJson(output).toMatchFileSnapshot('./fixtures/04/mgo-resource.snap.json');
});

test('04: ui-schema', async () => {
    const output = nlCorePatient.parse(input04 as Patient);
    const zibUiSchema = nlCorePatient.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(zibUiSchema).toMatchFileSnapshot(
        './fixtures/04/ui-schema.snap.json'
    );
});

test('04: summary', async () => {
    const output = nlCorePatient.parse(input04 as Patient);
    const uiSchema = nlCorePatient.summary(
        output,
        testSchemaContext({
            isSummary: true,
        })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/04/summary.snap.json'
    );
});

test('05: mgo-resource', async () => {
    const output = nlCorePatient.parse(input05 as Patient);
    await expectJson(output).toMatchFileSnapshot('./fixtures/05/mgo-resource.snap.json');
});

test('05: ui-schema', async () => {
    const output = nlCorePatient.parse(input05 as Patient);
    const zibUiSchema = nlCorePatient.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(zibUiSchema).toMatchFileSnapshot(
        './fixtures/05/ui-schema.snap.json'
    );
});

test('05: summary', async () => {
    const output = nlCorePatient.parse(input05 as Patient);
    const uiSchema = nlCorePatient.summary(output, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/05/summary.snap.json'
    );
});

test('06: mgo-resource', async () => {
    const output = nlCorePatient.parse(input06 as Patient);
    await expectJson(output).toMatchFileSnapshot('./fixtures/06/mgo-resource.snap.json');
});

test('06: ui-schema', async () => {
    const output = nlCorePatient.parse(input06 as Patient);
    const zibUiSchema = nlCorePatient.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(zibUiSchema).toMatchFileSnapshot(
        './fixtures/06/ui-schema.snap.json'
    );
});

test('06: summary', async () => {
    const output = nlCorePatient.parse(input06 as Patient);
    const uiSchema = nlCorePatient.summary(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/06/summary.snap.json'
    );
});

test('01: card', async () => {
    const output = nlCorePatient.parse(input01 as Patient);
    const card = nlCorePatient.card!(output, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('card returns default label if there is no name', () => {
    const output = nlCorePatient.parse(input01 as Patient);
    output.name = undefined;
    const card = nlCorePatient.card!(output, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(fhirMessage('fhir.unknown'));
});
