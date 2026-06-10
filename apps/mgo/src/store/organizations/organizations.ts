import { dataServiceConfigs } from '$/config';
import { DataService, Organization as OrganizationSearchResult } from '@minvws/mgo-org-search';
import { createUniqueSlug } from '@minvws/mgo-utils';
import { Merge } from 'type-fest';
import { StateCreator } from 'zustand';
import { ResourcesSlice } from '../resources/resources';

const supportedDataServiceIds = new Set(dataServiceConfigs.map((x) => x.id));

export type DataServiceTokens = {
    accessToken?: string;
    refreshToken?: string;
    correlationId?: string;
};

export type DataServiceWithToken = DataService & DataServiceTokens;

export type OrganizationSearchResultWithDataServices = Merge<
    OrganizationSearchResult,
    {
        dataServices: DataServiceWithToken[];
    }
>;

export interface HealthcareOrganization extends Omit<
    OrganizationSearchResultWithDataServices,
    'normalizedName'
> {
    slug: string;
}

export interface OrganizationsSlice {
    organizations: HealthcareOrganization[];
    addOrganization: (
        organizationSearchResult: OrganizationSearchResultWithDataServices
    ) => HealthcareOrganization;
    hasOrganizations: () => boolean;
    hasOrganizationById: (id: string) => boolean;
    getOrganizationById: (id?: string) => HealthcareOrganization | undefined;
    getDataServiceById: (
        organizationId?: string,
        dataServiceId?: string
    ) => OrganizationSearchResultWithDataServices['dataServices'][number] | undefined;
    getDataServiceResourceEndpoint: (
        organizationId?: string,
        dataServiceId?: string
    ) => string | undefined;
    getUnauthenticatedDataServiceIds: (organizationId?: string) => string[];
    getOrganizationBySlug: (slug?: string) => HealthcareOrganization | undefined;
    updateOrganizationDataServiceTokens: (
        organizationId: string,
        dataServiceIds: string[],
        tokens: DataServiceTokens
    ) => void;
    removeOrganizationBySlug: (slug: string) => void;
}

function updateDataServiceTokens(
    organization: HealthcareOrganization,
    dataServiceIds: Set<string>,
    tokens: DataServiceTokens
) {
    return {
        ...organization,
        dataServices: organization.dataServices.map((dataService) =>
            dataServiceIds.has(dataService.id) ? { ...dataService, ...tokens } : dataService
        ),
    };
}

export const createOrganizationsSlice: StateCreator<
    OrganizationsSlice & ResourcesSlice,
    [],
    [],
    OrganizationsSlice
> = (set, get) => ({
    organizations: [],

    addOrganization: (organizationSearchResult) => {
        const slugs = get().organizations.map((x) => x.slug);
        const { normalizedName, ...rest } = organizationSearchResult;

        const healthcareOrganization = {
            ...rest,
            // NOTE: Do not use any organization information as a slug as it could potentially be sensitive information
            slug: createUniqueSlug('aanbieder', slugs),
        };

        set(({ organizations }) => ({
            organizations: [...organizations, healthcareOrganization],
        }));

        return healthcareOrganization;
    },

    hasOrganizations: () => get().organizations.length > 0,

    hasOrganizationById: (id) => get().organizations.some((x) => x.id === id),

    getOrganizationById: (id) => {
        if (!id) return;
        return get().organizations.find((x) => x.id === id);
    },

    getDataServiceById: (organizationId, dataServiceId) => {
        const organization = get().getOrganizationById(organizationId);
        return organization?.dataServices?.find((x) => x.id === dataServiceId);
    },

    getDataServiceResourceEndpoint: (organizationId, dataServiceId) => {
        return get().getDataServiceById(organizationId, dataServiceId)?.resourceEndpoint;
    },

    getUnauthenticatedDataServiceIds: (organizationId) => {
        const organization = get().getOrganizationById(organizationId);

        if (!organization) {
            return [];
        }

        return organization.dataServices
            .filter((dataService) => supportedDataServiceIds.has(dataService.id))
            .filter((dataService) => !dataService.accessToken)
            .map((dataService) => dataService.id);
    },

    getOrganizationBySlug: (slug) => {
        if (!slug) return;
        return get().organizations.find((x) => x.slug === slug);
    },

    updateOrganizationDataServiceTokens: (organizationId, dataServiceIds, tokens) => {
        if (!organizationId || dataServiceIds.length === 0) {
            return;
        }

        const targetDataServiceIds = new Set(dataServiceIds);
        set(({ organizations }) => ({
            organizations: organizations.map((organization) => {
                if (organization.id !== organizationId) {
                    return organization;
                }

                return updateDataServiceTokens(organization, targetDataServiceIds, tokens);
            }),
        }));
    },

    removeOrganizationBySlug: (slug) => {
        const organization = get().getOrganizationBySlug(slug);
        if (!organization) {
            return;
        }
        set(({ resources, organizations }) => {
            const nextOrganizations = organizations.filter((x) => x.id !== organization.id);
            const nextResources = resources.filter(
                (resource) => resource.source.organizationId !== organization.id
            );
            return nextResources.length === resources.length
                ? { organizations: nextOrganizations }
                : { organizations: nextOrganizations, resources: nextResources };
        });
    },
});
