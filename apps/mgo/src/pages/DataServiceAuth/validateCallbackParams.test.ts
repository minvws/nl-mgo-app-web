import { type HealthcareOrganization } from '$/store';
import { faker } from '$test/faker';
import { expect, test } from 'vitest';
import { type DataServiceAuthCallbackParams } from './useCallbackParams';
import { validateCallbackParams } from './validateCallbackParams';

function createOrganization(id: string): HealthcareOrganization {
    return { id, dataServices: [] } as unknown as HealthcareOrganization;
}

function createCallbackParams(
    overrides: Partial<DataServiceAuthCallbackParams> = {}
): DataServiceAuthCallbackParams {
    const organizationId = faker.string.uuid();
    const dataServiceId = faker.string.uuid();
    return {
        organizationId,
        dataServiceId,
        accessToken: faker.string.alphanumeric(12),
        refreshToken: faker.string.alphanumeric(12),
        correlationId: faker.string.uuid(),
        scope: [dataServiceId, faker.string.uuid()],
        ...overrides,
    };
}

test('returns validated params for valid callback params', () => {
    const params = createCallbackParams();
    const result = validateCallbackParams({
        callbackParams: params,
        getOrganizationById: () => createOrganization(params.organizationId!),
    });

    expect(result.validationError).toBeUndefined();
    expect(result.validatedParams).toEqual(params);
});

test('returns invalid params error when required params are missing', () => {
    const params = createCallbackParams({ accessToken: null });
    const result = validateCallbackParams({
        callbackParams: params,
        getOrganizationById: () => createOrganization(faker.string.uuid()),
    });

    expect(result.validationError).toContain('Invalid callback params');
    expect(result.validatedParams).toBeUndefined();
});

test('returns scope error when requested data service is not in scope', () => {
    const params = createCallbackParams({ dataServiceId: faker.string.uuid() });
    const result = validateCallbackParams({
        callbackParams: params,
        getOrganizationById: () => createOrganization(params.organizationId!),
    });

    expect(result.validationError).toBe(
        `Data service (${params.dataServiceId}) not found in scope: ${params.scope.join(', ')}`
    );
    expect(result.validatedParams).toBeUndefined();
});

test('returns organization not found error when organization does not exist', () => {
    const params = createCallbackParams();
    const result = validateCallbackParams({
        callbackParams: params,
        getOrganizationById: () => undefined,
    });

    expect(result.validationError).toBe(`Organization (${params.organizationId}) not found`);
    expect(result.validatedParams).toBeUndefined();
});
