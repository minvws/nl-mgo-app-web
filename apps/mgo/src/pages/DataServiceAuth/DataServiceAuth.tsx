import { useDataServiceAuth, useLogger } from '$/hooks';
import { Navigate, useNavigate } from '$/routing';
import { useStore } from '$/store';
import { useEffect } from 'react';
import { useCallbackParams } from './useCallbackParams';

const redirectTo = '/zorgaanbieders';

export function DataServiceAuth() {
    const navigate = useNavigate();
    const { log } = useLogger();
    const getUnauthenticatedDataServiceIds = useStore.use.getUnauthenticatedDataServiceIds();
    const updateOrganizationDataServiceTokens = useStore.use.updateOrganizationDataServiceTokens();

    const { startAuthRedirect } = useDataServiceAuth();
    const { validationError, validatedParams } = useCallbackParams();

    useEffect(() => {
        if (validationError || !validatedParams) {
            return;
        }
        const { organizationId, scope, accessToken, refreshToken, correlationId } = validatedParams;

        updateOrganizationDataServiceTokens(organizationId, scope, {
            accessToken,
            refreshToken,
            correlationId,
        });

        const unauthenticatedDataServiceId = getUnauthenticatedDataServiceIds(organizationId)[0];
        if (unauthenticatedDataServiceId) {
            log.warn(
                `Organization (${organizationId}) has unauthenticated data service (${unauthenticatedDataServiceId})`
            );
            startAuthRedirect({ organizationId, dataServiceId: unauthenticatedDataServiceId });
            return;
        }

        navigate(redirectTo, { replace: true });
    }, [
        log,
        navigate,
        startAuthRedirect,
        getUnauthenticatedDataServiceIds,
        updateOrganizationDataServiceTokens,
        validatedParams,
        validationError,
    ]);

    if (validationError) {
        log.error(validationError);
        return <Navigate to="/" replace />;
    }

    return null;
}
