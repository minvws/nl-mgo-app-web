import { expectHealthCareUiSchemaJson, expectJson, testSchemaContext } from '$test';
import { type Observation } from '@minvws/mgo-fhir/r3';
import { test } from 'vitest';
import input01 from './fixtures/01/fhir-resource.json' with { type: 'json' };
import { zibParticipationInSociety } from './zibParticipationInSociety.js';

test('01: mgo-resource', async () => {
    const mgoResource = zibParticipationInSociety.parse(input01 as Observation);
    await expectJson(mgoResource).toMatchFileSnapshot('./fixtures/01/mgo-resource.snap.json');
});

test('01: ui-schema', async () => {
    const mgoResource = zibParticipationInSociety.parse(input01 as Observation);
    const uiSchema = zibParticipationInSociety.uiSchema(mgoResource, testSchemaContext());
    await expectHealthCareUiSchemaJson(uiSchema).toMatchFileSnapshot(
        './fixtures/01/ui-schema.snap.json'
    );
});

test('01: ui-summary', async () => {
    const mgoResource = zibParticipationInSociety.parse(input01 as Observation);
    const schema = zibParticipationInSociety.summary(
        mgoResource,
        testSchemaContext({ isSummary: true })
    );
    await expectHealthCareUiSchemaJson(schema).toMatchFileSnapshot(
        './fixtures/01/summary.snap.json'
    );
});

test('01: card', async () => {
    const mgoResource = zibParticipationInSociety.parse(input01 as Observation);
    const card = zibParticipationInSociety.card(
        mgoResource,
        testSchemaContext({
            organization: { name: 'test-organization' },
        })
    );
    await expectJson(card).toMatchFileSnapshot('./fixtures/01/card.snap.json');
});
