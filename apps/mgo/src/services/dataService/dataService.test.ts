import { faker } from '$test/faker';
import { losslessParse } from '@minvws/mgo-utils';
import { beforeEach, expect, test, vi } from 'vitest';
import { createDataService } from './dataService';

const hoisted = vi.hoisted(() => {
    return {
        kyCreate: vi.fn(),
        appConfig: { dva_url: 'https://dva.test' },
        getDataServiceConfig: vi.fn(),
    };
});

vi.mock('ky', () => ({
    default: { create: hoisted.kyCreate },
}));

vi.mock('$/config', () => ({
    appConfig: hoisted.appConfig,
    getDataServiceConfig: hoisted.getDataServiceConfig,
}));

beforeEach(() => {
    hoisted.kyCreate.mockReset();
    hoisted.getDataServiceConfig.mockReset();
});

test('returns undefined when dataService config is missing', () => {
    const organizationId = faker.string.uuid();
    const dataServiceId = faker.string.uuid();
    const resourceEndpoint = faker.internet.url();

    hoisted.getDataServiceConfig.mockReturnValue(undefined);

    const result = createDataService({
        organizationId,
        dataServiceId,
        resourceEndpoint,
    });

    expect(result).toBeUndefined();
    expect(hoisted.kyCreate).not.toHaveBeenCalled();
});

test('creates ky instance with correct options and sets meta', () => {
    const dataServiceConfig = {
        id: faker.string.uuid(),
        fhirVersion: faker.system.semver(),
        fhirVersionEnum: 'R4',
    };
    hoisted.getDataServiceConfig.mockReturnValue(dataServiceConfig);

    const instance: Record<string, unknown> = {};
    hoisted.kyCreate.mockReturnValue(instance);

    const organizationId = faker.string.uuid();
    const resourceEndpoint = faker.internet.url();
    const correlationId = faker.string.uuid();
    const result = createDataService({
        organizationId,
        dataServiceId: dataServiceConfig.id,
        resourceEndpoint,
        correlationId,
    });

    expect(hoisted.kyCreate).toHaveBeenCalledWith(
        expect.objectContaining({
            prefixUrl: `${hoisted.appConfig.dva_url}/fhir`,
            parseJson: losslessParse,
            headers: expect.objectContaining({
                Accept: `application/fhir+json; fhirVersion=${dataServiceConfig.fhirVersion}`,
                'x-mgo-healthcare-provider-id': organizationId,
                'x-mgo-dva-target': resourceEndpoint,
                'x-correlation-id': correlationId,
            }),
        })
    );

    expect(result).toBe(instance);
    expect(result?.meta).toEqual({
        dataServiceId: dataServiceConfig.id,
        fhirVersionEnum: dataServiceConfig.fhirVersionEnum,
    });
});
