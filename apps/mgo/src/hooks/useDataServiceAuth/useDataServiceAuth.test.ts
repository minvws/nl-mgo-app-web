import { appConfig } from '$/config';
import { type HealthcareOrganization, useStore } from '$/store';
import { faker } from '$test/faker';
import { renderHook } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { useDataServiceAuth } from './useDataServiceAuth';

const hoisted = vi.hoisted(() => ({
    useMutation: vi.fn(),
    kyPost: vi.fn(),
    mutate: vi.fn(),
    capturedOptions: undefined as Record<string, unknown> | undefined,
}));

vi.mock('@tanstack/react-query', () => ({
    useMutation: hoisted.useMutation,
}));

vi.mock('ky', () => ({
    default: {
        post: hoisted.kyPost,
    },
}));

beforeEach(() => {
    vi.clearAllMocks();
    useStore.setState({ organizations: [], resources: [] });
    vi.stubGlobal('location', {
        origin: 'https://app.test',
        assign: vi.fn(),
    } as unknown as Location);

    hoisted.useMutation.mockImplementation((options: Record<string, unknown>) => {
        hoisted.capturedOptions = options;
        return {
            mutate: hoisted.mutate,
            isPending: false,
            isError: false,
            error: null,
        };
    });
});

function seedStoreWithDataService({
    organizationId,
    dataServiceId,
    medmijId,
    authEndpoint,
    tokenEndpoint,
    accessToken,
}: {
    organizationId: string;
    dataServiceId: string;
    medmijId: string;
    authEndpoint: string;
    tokenEndpoint: string;
    accessToken?: string;
}) {
    const organization = {
        id: organizationId,
        slug: faker.string.uuid(),
        medmijId,
        dataServices: [
            {
                id: dataServiceId,
                authEndpoint,
                tokenEndpoint,
                accessToken,
            },
        ],
    } as unknown as HealthcareOrganization;

    useStore.setState({ organizations: [organization], resources: [] });
}

test('returns mutation state and startAuthRedirect alias', () => {
    const { result } = renderHook(() => useDataServiceAuth());

    expect(result.current.startAuthRedirect).toBe(hoisted.mutate);
    expect(result.current.isPending).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
});

test('mutationFn throws when organization or data service is missing', async () => {
    renderHook(() => useDataServiceAuth());

    await expect(
        (
            hoisted.capturedOptions!.mutationFn as ({
                organizationId,
                dataServiceId,
            }: {
                organizationId: string;
                dataServiceId: string;
            }) => Promise<unknown>
        )({
            organizationId: faker.string.uuid(),
            dataServiceId: faker.string.uuid(),
        })
    ).rejects.toThrow('Organization or data service not found');
});

test('mutationFn throws when data service is already authenticated', async () => {
    renderHook(() => useDataServiceAuth());
    const organizationId = faker.string.uuid();
    const dataServiceId = faker.string.uuid();
    seedStoreWithDataService({
        organizationId,
        dataServiceId,
        medmijId: faker.string.uuid(),
        authEndpoint: faker.internet.url(),
        tokenEndpoint: faker.internet.url(),
        accessToken: faker.string.alphanumeric(20),
    });

    await expect(
        (
            hoisted.capturedOptions!.mutationFn as ({
                organizationId,
                dataServiceId,
            }: {
                organizationId: string;
                dataServiceId: string;
            }) => Promise<unknown>
        )({
            organizationId,
            dataServiceId,
        })
    ).rejects.toThrow('Data service already authenticated');
});

test('mutationFn posts getstate payload and returns response json', async () => {
    renderHook(() => useDataServiceAuth());
    const organizationId = faker.string.uuid();
    const dataServiceId = faker.string.uuid();
    const medmijId = faker.string.uuid();
    const authorizationServerUrl = faker.internet.url();
    const tokenEndpointUrl = faker.internet.url();
    const expected = { url_to_request: faker.internet.url() };

    seedStoreWithDataService({
        organizationId,
        dataServiceId,
        medmijId,
        authEndpoint: authorizationServerUrl,
        tokenEndpoint: tokenEndpointUrl,
        accessToken: undefined,
    });
    hoisted.kyPost.mockReturnValue({
        json: vi.fn().mockResolvedValue(expected),
    });

    const result = await (
        hoisted.capturedOptions!.mutationFn as ({
            organizationId,
            dataServiceId,
        }: {
            organizationId: string;
            dataServiceId: string;
        }) => Promise<{ url_to_request: string }>
    )({
        organizationId,
        dataServiceId,
    });

    expect(hoisted.kyPost).toHaveBeenCalledWith(`${appConfig.dva_url}/getstate`, {
        json: {
            authorization_server_url: authorizationServerUrl,
            token_endpoint_url: tokenEndpointUrl,
            medmij_scope: medmijId,
            client_target_url: `https://app.test/callback/data-service-auth?organizationId=${organizationId}&dataServiceId=${dataServiceId}`,
        },
    });
    expect(result).toEqual(expected);
});

test('onSuccess redirects browser to the returned url', () => {
    renderHook(() => useDataServiceAuth());
    const urlToRequest = faker.internet.url();

    (
        hoisted.capturedOptions!.onSuccess as ({
            url_to_request,
        }: {
            url_to_request: string;
        }) => void
    )({
        url_to_request: urlToRequest,
    });

    expect(window.location.assign).toHaveBeenCalledWith(urlToRequest);
});
