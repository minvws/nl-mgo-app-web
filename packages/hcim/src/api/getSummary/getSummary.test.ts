import { faker } from '$test';
import { EmptyValue, type HealthUiSchema, type HealthUiSchemaFunction } from '@minvws/mgo-hcim-ui';
import { expect, test, vi, type MockedFunction } from 'vitest';
import { type ResourceConfig } from '../../resourceTypes.js';
import { getResourceConfig } from '../getResourceConfig/getResourceConfig.js';
import { type MgoResource } from '../resources/resources.js';
import { createSchemaContext, SchemaOptions } from '../schemaContext/schemaContext.js';
import { getSummary } from './getSummary.js';

const mockGetResourceConfig = getResourceConfig as MockedFunction<typeof getResourceConfig>;

vi.mock('../getResourceConfig/getResourceConfig', () => ({
    getResourceConfig: vi.fn(),
}));

test('throws if the input is a MGO resource', () => {
    expect(() => getSummary({} as MgoResource<'R3'>)).toThrowError(
        `input does not seem to be a valid MGO Resource. Received MGO resource profile: "undefined"`
    );
});

test('throws if no config could be found', () => {
    mockGetResourceConfig.mockImplementation(() => undefined);
    const mgoResource = {
        resourceType: faker.lorem.word(),
        profile: faker.lorem.word(),
    };

    expect(() => {
        getSummary(mgoResource as MgoResource<'R3'>);
    }).toThrowError(`No config found for MGO Resource with profile: "${mgoResource.profile}"`);
});

test('returns mock schema if there is no summary', () => {
    mockGetResourceConfig.mockImplementation(
        () =>
            ({
                summary: undefined,
            }) as ResourceConfig<any, any, any> // eslint-disable-line @typescript-eslint/no-explicit-any
    );

    const mgoResource = {
        id: faker.lorem.slug(),
        referenceId: faker.lorem.slug(),
        resourceType: faker.lorem.word(),
        profile: faker.lorem.word(),
    };

    const result = getSummary(mgoResource as MgoResource<'R3'>);
    expect(result).toEqual({
        label: mgoResource.id,
        children: [
            {
                id: 'options',
                label: 'Opties',
                excludeFromPrint: true,
                children: [
                    {
                        id: 'reference_link',
                        type: 'REFERENCE_LINK',
                        label: 'Bekijk alle gegevens',
                        reference: mgoResource.referenceId,
                    },
                ],
            },
        ],
    });
});

test('returns mock schema with card title label if there is no summary and no id', () => {
    const cardTitle = faker.lorem.words();
    mockGetResourceConfig.mockImplementation(
        () =>
            ({
                summary: undefined,
                card: vi.fn(() => ({ title: cardTitle })),
            }) as unknown as ResourceConfig<any, any, any> // eslint-disable-line @typescript-eslint/no-explicit-any
    );

    const mgoResource = {
        referenceId: faker.lorem.slug(),
        resourceType: faker.lorem.word(),
        profile: faker.lorem.word(),
    };

    const result = getSummary(mgoResource as MgoResource<'R3'>);
    expect(result.label).toEqual(cardTitle);
});

test('returns the result of the summary ui schema and passed any extra resources', () => {
    const summaryUiSchema: HealthUiSchema = { label: 'Summary', children: [] };
    const summaryFunc: HealthUiSchemaFunction<any, any> = vi.fn(() => summaryUiSchema); // eslint-disable-line @typescript-eslint/no-explicit-any

    mockGetResourceConfig.mockImplementation(
        () =>
            ({
                summary: summaryFunc,
            }) as ResourceConfig<any, any, any> // eslint-disable-line @typescript-eslint/no-explicit-any
    );

    const mgoResource = {
        resourceType: faker.lorem.word(),
        profile: faker.lorem.word(),
    };

    const resources = [{ profile: faker.lorem.word() }];

    const result = getSummary(
        mgoResource as MgoResource<'R3'>,
        { resources } as SchemaOptions<'R3'>
    );

    expect(result).toEqual(summaryUiSchema);
    expect(summaryFunc).toHaveBeenCalledWith(mgoResource, expect.objectContaining({ resources }));
});

test('empty entries in the resulting summary ui schema are set with defaults', () => {
    const summaryUiSchema: HealthUiSchema = {
        label: 'Summary',
        children: [
            {
                id: 'group',
                label: faker.lorem.sentence(),
                children: [
                    {
                        id: 'single',
                        type: 'SINGLE_VALUE',
                        label: faker.lorem.sentence(),
                        value: undefined,
                    },
                ],
            },
        ],
    };
    const summary: HealthUiSchemaFunction<any, any> = vi.fn(() => summaryUiSchema); // eslint-disable-line @typescript-eslint/no-explicit-any
    mockGetResourceConfig.mockImplementation(() => ({ summary }) as ResourceConfig<any, any, any>); // eslint-disable-line @typescript-eslint/no-explicit-any

    const mgoResource = {
        resourceType: faker.lorem.word(),
        profile: faker.lorem.word(),
    };

    const { formatMessage } = createSchemaContext({
        ignoreMissingTranslations: true,
        locale: 'nl-NL',
    });

    const result = getSummary(mgoResource as MgoResource<'R3'>);
    const singleValueDisplay = (result?.children[0].children[0] as EmptyValue)?.display;

    expect(singleValueDisplay).toBe(formatMessage('fhir.empty_value'));
});
