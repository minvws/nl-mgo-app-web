import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type DocumentReference } from '@minvws/mgo-fhir/r4';
import { fhirMessage } from '@minvws/mgo-intl/test/shared';
import { expect, test } from 'vitest';
import { r4BbsDocumentReference } from './bbsDocumentReference.js';
import input01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import input02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import input03 from './fixtures/03/fhir-resource.json' with { type: 'json' };

test('01: mgo-resource', async () => {
    const output = r4BbsDocumentReference.parse(input01 as DocumentReference);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('02: mgo-resource', async () => {
    const output = r4BbsDocumentReference.parse(input02 as DocumentReference);
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('03: mgo-resource', async () => {
    const output = r4BbsDocumentReference.parse(input03 as DocumentReference);
    await expectJson(output).toMatchFileSnapshot('./fixtures/03/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const output = r4BbsDocumentReference.parse(input01 as DocumentReference);
    const uiSchema = r4BbsDocumentReference.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('02: ui-schema', async () => {
    const output = r4BbsDocumentReference.parse(input02 as DocumentReference);
    const uiSchema = r4BbsDocumentReference.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('03: ui-schema', async () => {
    const output = r4BbsDocumentReference.parse(input03 as DocumentReference);
    const uiSchema = r4BbsDocumentReference.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/03/ui-schema.snap.json'
    );
});

test('01: ui-schema returns the expected output when there is no content', async () => {
    const output = r4BbsDocumentReference.parse(input01 as DocumentReference);
    output.content = [];
    const uiSchema = r4BbsDocumentReference.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema-no-content.snap.json'
    );
});

test('01: card', async () => {
    const output = r4BbsDocumentReference.parse(input01 as DocumentReference);
    const card = r4BbsDocumentReference.card!(output, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('card returns default label if content is empty', () => {
    const output = r4BbsDocumentReference.parse(input01 as DocumentReference);
    output.content = [];
    const card = r4BbsDocumentReference.card!(output, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(fhirMessage('fhir.unknown'));
});
