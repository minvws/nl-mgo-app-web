import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import input01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import input02 from './fixtures/02/fhir-resource.json' with { type: 'json' };
import { zibFamilySituation } from './zibFamilySituation.js';
import { expect, test } from 'vitest';

test('01: mgo-resource', async () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    const uiSchema = zibFamilySituation.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: detail', async () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    const uiSchema = zibFamilySituation.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    const uiSchema = zibFamilySituation.summary(output, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    const card = zibFamilySituation.card(output, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card uses fallback when there is no component', () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    output.component = undefined;
    const card = zibFamilySituation.card(output, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(output.id);
});

test('01: card uses fallback when there is no id', () => {
    const output = zibFamilySituation.parse(input01 as Observation);
    output.component = undefined;
    output.id = undefined;
    const card = zibFamilySituation.card(output, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual('');
});

test('02: mgo-resource', async () => {
    const output = zibFamilySituation.parse(input02 as Observation);
    await expectJson(output).toMatchFileSnapshot('./fixtures/02/mgo-resource.snap.json');
});

test('02: ui-schema', async () => {
    const output = zibFamilySituation.parse(input02 as Observation);
    const uiSchema = zibFamilySituation.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/ui-schema.snap.json'
    );
});

test('02: summary', async () => {
    const output = zibFamilySituation.parse(input02 as Observation);
    const uiSchema = zibFamilySituation.summary(output, testSchemaContext({ isSummary: true }));
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/02/summary.snap.json'
    );
});

test('02: card', async () => {
    const output = zibFamilySituation.parse(input02 as Observation);
    const card = zibFamilySituation.card(output, testSchemaContext({ isSummary: true }));
    await expectJson(card).toMatchFileSnapshot('./fixtures/02/card.snap.json');
});

test('02: card uses fallback when there is no component', () => {
    const output = zibFamilySituation.parse(input02 as Observation);
    output.component = undefined;
    const card = zibFamilySituation.card(output, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual(output.id);
});

test('02: card uses fallback when there is no id', () => {
    const output = zibFamilySituation.parse(input02 as Observation);
    output.component = undefined;
    output.id = undefined;
    const card = zibFamilySituation.card(output, testSchemaContext({ isSummary: true }));
    expect(card.title).toEqual('');
});
