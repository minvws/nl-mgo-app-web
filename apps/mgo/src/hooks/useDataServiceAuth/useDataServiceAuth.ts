import { appConfig } from '$/config';
import { useStore } from '$/store';
import { useMutation } from '@tanstack/react-query';
import ky from 'ky';

type GetStateResponse = {
    url_to_request: string;
};

type DataServiceAuthParams = {
    organizationId: string;
    dataServiceId: string;
};

export function useDataServiceAuth() {
    const getOrganizationById = useStore.use.getOrganizationById();
    const getDataServiceById = useStore.use.getDataServiceById();

    const mutation = useMutation({
        mutationFn: async ({ organizationId, dataServiceId }: DataServiceAuthParams) => {
            const organization = getOrganizationById(organizationId);
            const dataService = getDataServiceById(organizationId, dataServiceId);

            if (!organization || !dataService) {
                throw new Error('Organization or data service not found');
            }

            if (dataService.accessToken) {
                throw new Error('Data service already authenticated');
            }

            const { authEndpoint: authorization_server_url, tokenEndpoint: token_endpoint_url } =
                dataService;

            return await ky
                .post<GetStateResponse>(`${appConfig.dva_url}/getstate`, {
                    json: {
                        authorization_server_url,
                        token_endpoint_url,
                        medmij_scope: organization.medmijId,
                        client_target_url: `${window.location.origin}/callback/data-service-auth?organizationId=${organizationId}&dataServiceId=${dataServiceId}`,
                    },
                })
                .json();
        },
        onSuccess: ({ url_to_request }) => {
            window.location.assign(url_to_request);
        },
    });

    return {
        startAuthRedirect: mutation.mutate,
        isPending: mutation.isPending,
        isError: mutation.isError,
        error: mutation.error,
    };
}
