import { fetchHealthData, HealthRequest } from './fetchHealthData';

export interface HealthQueryOptions {
    organizationId: string;
    dataServiceId: string;
    resourceEndpoint: string;
    endpointId: string;
    accessToken?: string;
    correlationId?: string;
}

export const HEALTH_QUERY_KEY = 'health';

export function createHealthQuery(query: HealthQueryOptions) {
    const {
        organizationId,
        dataServiceId,
        resourceEndpoint,
        endpointId,
        accessToken,
        correlationId,
    } = query;

    return {
        meta: {
            organizationId,
            dataServiceId,
            endpointId,
            accessToken,
            correlationId,
        },
        queryKey: [
            HEALTH_QUERY_KEY,
            organizationId,
            resourceEndpoint,
            dataServiceId,
            endpointId,
            accessToken,
            correlationId,
        ],
        queryFn: async () => {
            const request: HealthRequest = {
                organizationId,
                dataServiceId,
                resourceEndpoint,
                endpointId,
                accessToken,
                correlationId,
            };

            return await fetchHealthData(request);
        },
        staleTime: Infinity,
        retryOnMount: false,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    };
}

export type HealthQueryConfig = ReturnType<typeof createHealthQuery>;
