import type { HealthcareOrganization } from '$/store';
import { SetNonNullable } from 'type-fest';
import type { DataServiceAuthCallbackParams } from './useCallbackParams';

const requiredParams = [
    'organizationId',
    'dataServiceId',
    'accessToken',
    'refreshToken',
    'correlationId',
] as const satisfies readonly (keyof DataServiceAuthCallbackParams)[];

type RequiredCallbackParamKeys = (typeof requiredParams)[number];

export type ValidatedDataServiceAuthCallbackParams = SetNonNullable<
    DataServiceAuthCallbackParams,
    RequiredCallbackParamKeys
>;

export type ValidateCallbackParamsResult =
    | {
          validationError: string;
          validatedParams: undefined;
      }
    | {
          validationError: undefined;
          validatedParams: ValidatedDataServiceAuthCallbackParams;
      };

function hasRequiredParams(
    callbackParams: DataServiceAuthCallbackParams
): callbackParams is ValidatedDataServiceAuthCallbackParams {
    return requiredParams.every((param) => Boolean(callbackParams[param]));
}

type ValidateCallbackParamsArgs = {
    callbackParams: DataServiceAuthCallbackParams;
    getOrganizationById: (organizationId?: string) => HealthcareOrganization | undefined;
};

export function validateCallbackParams({
    callbackParams,
    getOrganizationById,
}: ValidateCallbackParamsArgs): ValidateCallbackParamsResult {
    if (!hasRequiredParams(callbackParams)) {
        return {
            validationError: `Invalid callback params, missing one or more required params: ${requiredParams.join(', ')}`,
            validatedParams: undefined,
        };
    }

    const { organizationId, dataServiceId, scope } = callbackParams;

    if (!scope.includes(dataServiceId)) {
        return {
            validationError: `Data service (${dataServiceId}) not found in scope: ${scope.join(', ')}`,
            validatedParams: undefined,
        };
    }

    if (!getOrganizationById(organizationId)) {
        return {
            validationError: `Organization (${organizationId}) not found`,
            validatedParams: undefined,
        };
    }

    return {
        validationError: undefined,
        validatedParams: callbackParams,
    };
}
