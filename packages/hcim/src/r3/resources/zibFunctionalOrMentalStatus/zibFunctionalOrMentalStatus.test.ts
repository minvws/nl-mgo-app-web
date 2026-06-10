import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import { expect, test } from 'vitest';
import input from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibFunctionalOrMentalStatus } from './zibFunctionalOrMentalStatus.js';

test('r01: mgo-resource', async () => {
    const output = zibFunctionalOrMentalStatus.parse(input as Observation);
    await expectJson(output).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const output = zibFunctionalOrMentalStatus.parse(input as Observation);
    const uiSchema = zibFunctionalOrMentalStatus.uiSchema(output, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: summary', async () => {
    const mgoResource = zibFunctionalOrMentalStatus.parse(input as Observation);
    const uiSchema = zibFunctionalOrMentalStatus.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const mgoResource = zibFunctionalOrMentalStatus.parse(input as Observation);
    const card = zibFunctionalOrMentalStatus.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});

test('01: card with code text', async () => {
    const mgoResource = zibFunctionalOrMentalStatus.parse(input as Observation);
    mgoResource.code = {
        _type: 'codeableConcept',
        text: 'Test Code',
        coding: [],
    };

    const card = zibFunctionalOrMentalStatus.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Test code');
});

test('01: card without code', async () => {
    const mgoResource = zibFunctionalOrMentalStatus.parse(input as Observation);
    mgoResource.code = undefined;
    const card = zibFunctionalOrMentalStatus.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    expect(card.title).toBe('Functionele of mentale status');
});
