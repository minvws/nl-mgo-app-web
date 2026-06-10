import { appConfig, getDataServiceConfig } from '$/config';
import { FhirVersion } from '@minvws/mgo-fhir';
import { losslessParse } from '@minvws/mgo-utils';
import ky, { type KyInstance } from 'ky';
import { Writable } from 'type-fest';

export interface DataServiceOptions {
    organizationId: string;
    dataServiceId: string;
    resourceEndpoint: string;
    accessToken?: string;
    correlationId?: string;
}

export type DataService = KyInstance & {
    readonly meta: {
        readonly dataServiceId: string;
        readonly fhirVersionEnum: FhirVersion;
    };
};

export function createDataService({
    dataServiceId,
    resourceEndpoint,
    accessToken,
    correlationId,
    organizationId,
}: DataServiceOptions): DataService | undefined {
    const dataServiceConfig = getDataServiceConfig(dataServiceId);

    if (!dataServiceConfig) {
        return;
    }

    const dataService = ky.create({
        prefixUrl: `${appConfig.dva_url}/fhir`,
        parseJson: losslessParse,
        timeout: 30000,
        headers: {
            Accept: `application/fhir+json; fhirVersion=${dataServiceConfig.fhirVersion}`,
            'x-mgo-healthcare-provider-id': organizationId,
            'x-mgo-dataservice-id': dataServiceId,
            'x-mgo-dva-target': resourceEndpoint,
            'x-mgo-access-token': accessToken,
            'x-correlation-id': correlationId,
        },
    });

    (dataService as unknown as Writable<DataService, 'meta'>).meta = {
        dataServiceId: dataServiceConfig.id,
        fhirVersionEnum: dataServiceConfig.fhirVersionEnum as FhirVersion,
    };

    return dataService as DataService;
}
