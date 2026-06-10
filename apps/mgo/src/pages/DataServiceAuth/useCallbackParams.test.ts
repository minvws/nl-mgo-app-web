import { type HealthcareOrganization, useStore } from '$/store';
import { faker } from '$test/faker';
import { renderHook } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { useCallbackParams } from './useCallbackParams';

test('useCallbackParams returns validated params for a valid callback URL', () => {
    const dataServiceId = faker.string.uuid();
    const callbackParams = {
        organizationId: faker.string.uuid(),
        dataServiceId,
        accessToken: faker.string.alphanumeric(10),
        refreshToken: faker.string.alphanumeric(10),
        correlationId: faker.string.uuid(),
        scope: [dataServiceId, faker.string.uuid()],
    };

    const organization = {
        id: callbackParams.organizationId,
        slug: faker.string.uuid(),
        medmijId: faker.string.uuid(),
        dataServices: [],
    } as unknown as HealthcareOrganization;
    useStore.setState({ organizations: [organization], resources: [] });

    const search = new URLSearchParams({
        organizationId: callbackParams.organizationId,
        dataServiceId: callbackParams.dataServiceId,
        access_code: callbackParams.accessToken,
        refresh_code: callbackParams.refreshToken,
        scope: callbackParams.scope.join(' '),
        correlation_id: callbackParams.correlationId,
    }).toString();

    vi.spyOn(window, 'location', 'get').mockReturnValue({
        search: `?${search}`,
    } as Location);

    const { result } = renderHook(() => useCallbackParams());

    expect(result.current.validationError).toBeUndefined();
    expect(result.current.validatedParams).toMatchObject(callbackParams);
});

test('useCallbackParams returns validation error when required params are missing', () => {
    useStore.setState({ organizations: [], resources: [] });
    vi.spyOn(window, 'location', 'get').mockReturnValue({
        search: '?expires_in=invalid&scope=',
    } as Location);

    const { result } = renderHook(() => useCallbackParams());

    expect(result.current.validationError).toBeDefined();
    expect(result.current.validatedParams).toBeUndefined();
});
