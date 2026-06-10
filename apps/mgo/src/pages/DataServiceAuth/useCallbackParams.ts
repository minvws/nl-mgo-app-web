import { useStore } from '$/store';
import { useMemo } from 'react';
import {
    type ValidateCallbackParamsResult,
    validateCallbackParams,
} from './validateCallbackParams';

export type DataServiceAuthCallbackParams = {
    organizationId: string | null;
    dataServiceId: string | null;
    accessToken: string | null;
    refreshToken: string | null;
    correlationId: string | null;
    scope: string[];
};
function toScopeArray(value: string | null) {
    if (!value) {
        return [];
    }

    return value
        .split(' ')
        .map((part) => part.trim())
        .filter(Boolean);
}

/**
 * Returns the callback params from the URL search params.
 * Not all params are used and therefore not parsed. But you can find
 * all the available params in the example below.
 *
 * example callback params:
 *   organizationId=mock-interoplab-hospital
 *   dataServiceId=47
 *   access_code=eyJraWQiOiIxYjY1MDE1NC1kYTZmLTQ4ZTktYWE0Yi1lZGM1YjY0YzFhZjIiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJleGFtcGxlX2VhZnNwcmFha19rd2FsaWZpY2F0aWUxIiwiYXVkIjoiZHZwLXByb3h5LnRlc3QubWdvLmlyZWFsaXNhdGllLm5sIiwibmJmIjoxNzc2ODY5OTc0LCJzY29wZSI6WyI0NyIsIjQ4IiwiNDkiLCI1MCIsIjYxIiwiNTEiLCI1MiJdLCJpc3MiOiJodHRwczovL2R2YS5pbnRlcm9wbGFiLmV1IiwiZXhwIjoxNzc2ODcwODc1LCJpYXQiOjE3NzY4Njk5NzQsImp0aSI6ImY0Y2ExOWFlLTVmNzQtNGU5Mi1hZTc2LTM1MzgwMGQ0MmQ3YSJ9.mITNiETscSegeOinKr-q9DHf5B6XieJ1wBfSPxMdAaPvuj55uHHcpzmEDOXfkOS_5_OepqMNUdzllQENEomuLh-oqZ1SykML4Vd_SY3zHJomwB20yFON-sUn-_eNVd_SnehS_MGMauR8oRKvHSNM0PDQ8itdVvTcQNJvcqZK4dP15U1qT0IxZeREHm8yekvnrswowHjZ1hDfc4v0LYL4xr1yM47szRbHb0CQMJZ7S0UopNoWVma3LpahIlTeMai_-39kIa9IgoAv4q1BTIucSUFGwLjldKEyxKw1ooEy-8zoSvObmnY5XqCsb5vAZDOkP_hKTJLqzdO1ZX14MODuGg
 *   token_type=Bearer
 *   expires_in=900
 *   refresh_code=F_lPfpqD9jj_rdDFEnTAKPDNyepq8_0ErDqNSwWtNw5WUXx-5hoqF1rI_jbmaCcMecEpXnyTPB6HGaON6LqIXj6EqksmslkzDMKb9aWF6HcgldD_SWV0RrdqvONYEwT2
 *   scope=47%2048%2049%2050%2061%2051%2052
 *   correlation_id=27ae3d09-2f36-4e9d-a0c7-16980910e464
 */
function parseCallbackParams(search: string): DataServiceAuthCallbackParams {
    const urlParams = new URLSearchParams(search);

    return {
        organizationId: urlParams.get('organizationId'),
        dataServiceId: urlParams.get('dataServiceId'),
        accessToken: urlParams.get('access_code'),
        refreshToken: urlParams.get('refresh_code'),
        correlationId: urlParams.get('correlation_id'),
        scope: toScopeArray(urlParams.get('scope')),
    };
}

export function useCallbackParams(): ValidateCallbackParamsResult {
    const getOrganizationById = useStore.use.getOrganizationById();
    return useMemo(() => {
        const callbackParams = parseCallbackParams(window.location.search);
        return validateCallbackParams({
            callbackParams,
            getOrganizationById,
        });
    }, [getOrganizationById]);
}
