import { dataServiceConfigs } from '$/config';
import { faker } from '$test/faker';
import { mockArray } from '@minvws/mgo-utils/test/shared';
import { expect, test } from 'vitest';
import { useStore } from '..';
import { OrganizationSearchResultWithDataServices } from './organizations';

function mockOrganizationSearchResult(): OrganizationSearchResultWithDataServices {
    return {
        ...faker.custom.organizationSearchResult(),
        dataServices: mockArray({
            factory: faker.custom.dataService,
            min: 1,
            max: 5,
        }),
    };
}

test('addOrganization adds an organization', async () => {
    let state = useStore.getState();
    expect(state.organizations).toEqual([]);

    const organizationSearchResult = mockOrganizationSearchResult();
    state.addOrganization(organizationSearchResult);

    state = useStore.getState();
    expect(state.organizations.length).toBe(1);
    expect(state.organizations[0].id).toBe(organizationSearchResult.id);
});

test('getOrganizationBySlug returns organization', async () => {
    const { addOrganization, getOrganizationBySlug } = useStore.getState();
    const organization = addOrganization(mockOrganizationSearchResult());
    expect(getOrganizationBySlug(organization.slug)).toBe(organization);
});

test('getOrganizationBySlug returns undefined if there is no match', async () => {
    const { getOrganizationBySlug } = useStore.getState();
    expect(getOrganizationBySlug()).toBe(undefined);
});

test('getOrganizationById returns organization', async () => {
    const { addOrganization, getOrganizationById } = useStore.getState();
    const organization = addOrganization(mockOrganizationSearchResult());
    expect(getOrganizationById(organization.id)).toBe(organization);
});

test('getOrganizationById returns undefined if there is no match', async () => {
    const { getOrganizationById } = useStore.getState();
    expect(getOrganizationById()).toBe(undefined);
});

test('removeOrganizationBySlug removes organization and its resources', async () => {
    const organization = faker.custom.healthcareOrganization();
    const organizationResource = faker.custom.resource();
    organizationResource.source.organizationId = organization.id;

    const otherResource = faker.custom.resource();
    useStore.setState({
        organizations: [organization],
        resources: [organizationResource, otherResource],
    });

    let state = useStore.getState();
    expect(state.organizations.length).toBe(1);
    expect(state.resources.length).toBe(2);

    state.removeOrganizationBySlug(organization.slug);

    state = useStore.getState();
    expect(state.organizations.length).toBe(0);
    expect(state.resources.length).toBe(1);
    expect(state.resources).not.toContain(organizationResource);
});

test(`removeOrganizationBySlug removes organization but doesn't change the resources if there is nothing to remove`, async () => {
    const organization = faker.custom.healthcareOrganization();
    const otherResource = faker.custom.resource();
    useStore.setState({
        organizations: [organization],
        resources: [otherResource],
    });

    let state = useStore.getState();
    expect(state.organizations.length).toBe(1);
    expect(state.resources.length).toBe(1);

    state.removeOrganizationBySlug(organization.slug);

    state = useStore.getState();
    expect(state.organizations.length).toBe(0);
    expect(state.resources.length).toBe(1);
});

test('removeOrganizationBySlug does not do anything if there is no organization', async () => {
    useStore.setState({
        organizations: [faker.custom.healthcareOrganization()],
        resources: [faker.custom.resource()],
    });

    const state = useStore.getState();
    state.removeOrganizationBySlug('non-existent');

    const newState = useStore.getState();
    expect(newState).toBe(state);
});

test('hasOrganizations returns true when there are registered organizations', async () => {
    let state = useStore.getState();

    expect(state.hasOrganizations()).toBe(false);

    state.addOrganization(mockOrganizationSearchResult());

    state = useStore.getState();
    expect(state.hasOrganizations()).toBe(true);
});

test('hasOrganizationById returns true when there are registered organizations with the same id', async () => {
    let state = useStore.getState();

    const organization = mockOrganizationSearchResult();

    expect(state.hasOrganizationById(organization.id)).toBe(false);

    state.addOrganization(organization);

    state = useStore.getState();
    expect(state.hasOrganizationById(organization.id)).toBe(true);
});

test('getDataServiceById returns the dataService', async () => {
    const organization = faker.custom.healthcareOrganization();
    const { id: organizationId, dataServices } = organization;
    const dataService = dataServices![0];

    useStore.setState({ organizations: [organization], resources: [] });

    const { getDataServiceById } = useStore.getState();
    expect(getDataServiceById(organizationId, dataService.id)).toBe(dataService);
});

test('getDataServiceResourceEndpoint returns the resource endpoint for organization and data service', async () => {
    const organization = faker.custom.healthcareOrganization();
    const { id: organizationId, dataServices } = organization;
    const { id: dataServiceId, resourceEndpoint } = dataServices![0];

    useStore.setState({ organizations: [organization], resources: [] });

    const { getDataServiceResourceEndpoint } = useStore.getState();
    expect(getDataServiceResourceEndpoint(organizationId, dataServiceId)).toBe(resourceEndpoint);
});

test('getDataServiceResourceEndpoint returns undefined when there is no match', async () => {
    useStore.setState({ organizations: [], resources: [] });

    const { getDataServiceResourceEndpoint } = useStore.getState();
    expect(getDataServiceResourceEndpoint('unknown-org', 'unknown-service')).toBeUndefined();
});

test('getUnauthenticatedDataServiceIds returns supported ids without access tokens', () => {
    const firstSupportedDataServiceId = dataServiceConfigs[0]?.id;
    if (!firstSupportedDataServiceId) {
        throw new Error('Expected at least one data service config');
    }

    const organization = faker.custom.healthcareOrganization();
    organization.dataServices = [
        faker.custom.dataService(),
        faker.custom.dataService(),
        faker.custom.dataService(),
    ];
    organization.dataServices[0].id = firstSupportedDataServiceId;
    organization.dataServices[0].accessToken = undefined;
    organization.dataServices[1].id = firstSupportedDataServiceId;
    organization.dataServices[1].accessToken = 'already-authenticated';
    organization.dataServices[2].id = `unsupported-${firstSupportedDataServiceId}`;
    organization.dataServices[2].accessToken = undefined;

    useStore.setState({ organizations: [organization], resources: [] });

    const { getUnauthenticatedDataServiceIds } = useStore.getState();
    expect(getUnauthenticatedDataServiceIds(organization.id)).toEqual([
        firstSupportedDataServiceId,
    ]);
});

test('getUnauthenticatedDataServiceIds returns empty array for unknown organization', () => {
    useStore.setState({ organizations: [], resources: [] });

    const { getUnauthenticatedDataServiceIds } = useStore.getState();
    expect(getUnauthenticatedDataServiceIds('unknown-org')).toEqual([]);
});

test('addOrganization creates unique slugs when a new organization is added', async () => {
    const existing = faker.custom.healthcareOrganization();
    existing.slug = 'aanbieder';

    useStore.setState({ organizations: [existing], resources: [] });

    const { addOrganization } = useStore.getState();
    const created = addOrganization(mockOrganizationSearchResult());

    const state = useStore.getState();
    expect(state.organizations.length).toBe(2);
    expect(created.slug).not.toBe(existing.slug);
});

test('updateOrganizationDataServiceTokens bulk updates matched data services for one organization', () => {
    const organization = faker.custom.healthcareOrganization();
    const otherOrganization = faker.custom.healthcareOrganization();
    const [firstDataService] = organization.dataServices;
    const secondDataService = organization.dataServices[1] ?? faker.custom.dataService();
    if (!organization.dataServices[1]) {
        organization.dataServices.push(secondDataService);
    }
    firstDataService.id = 'target-service-1';
    secondDataService.id = 'target-service-2';
    const targetIds = [firstDataService.id, secondDataService.id];

    useStore.setState({
        organizations: [organization, otherOrganization],
        resources: [],
    });

    const { updateOrganizationDataServiceTokens } = useStore.getState();
    updateOrganizationDataServiceTokens(organization.id, targetIds, {
        accessToken: 'access-code',
        refreshToken: 'refresh-code',
        correlationId: 'correlation-id',
    });

    const updatedOrganization = useStore.getState().getOrganizationById(organization.id);
    expect(updatedOrganization).toBeDefined();

    const updatedDataServices = updatedOrganization!.dataServices.filter((dataService) =>
        targetIds.includes(dataService.id)
    );
    expect(updatedDataServices).toHaveLength(2);
    updatedDataServices.forEach((dataService) => {
        expect(dataService.accessToken).toBe('access-code');
        expect(dataService.refreshToken).toBe('refresh-code');
        expect(dataService.correlationId).toBe('correlation-id');
    });

    const untouchedOrganization = useStore.getState().getOrganizationById(otherOrganization.id);
    expect(untouchedOrganization).toEqual(otherOrganization);
});

test('updateOrganizationDataServiceTokens does not update data services outside target ids', () => {
    const organization = faker.custom.healthcareOrganization();
    const targetDataService = organization.dataServices[0];
    const untouchedDataService = organization.dataServices[1] ?? faker.custom.dataService();
    if (!organization.dataServices[1]) {
        organization.dataServices.push(untouchedDataService);
    }
    targetDataService.id = 'target-service-only';
    untouchedDataService.id = 'untouched-service';

    useStore.setState({
        organizations: [organization],
        resources: [],
    });

    const { updateOrganizationDataServiceTokens } = useStore.getState();
    updateOrganizationDataServiceTokens(organization.id, [targetDataService.id], {
        accessToken: 'new-access',
        refreshToken: 'new-refresh',
        correlationId: 'new-correlation',
    });

    const updatedOrganization = useStore.getState().getOrganizationById(organization.id);
    const updatedTargetDataService = updatedOrganization!.dataServices.find(
        (dataService) => dataService.id === targetDataService.id
    );
    const updatedUntouchedDataService = updatedOrganization!.dataServices.find(
        (dataService) => dataService.id === untouchedDataService.id
    );

    expect(updatedTargetDataService).toMatchObject({
        accessToken: 'new-access',
        refreshToken: 'new-refresh',
        correlationId: 'new-correlation',
    });
    expect(updatedUntouchedDataService?.accessToken).toBe(untouchedDataService.accessToken);
    expect(updatedUntouchedDataService?.refreshToken).toBe(untouchedDataService.refreshToken);
    expect(updatedUntouchedDataService?.correlationId).toBe(untouchedDataService.correlationId);
});

test('updateOrganizationDataServiceTokens does nothing when organizationId is empty', () => {
    const organization = faker.custom.healthcareOrganization();
    useStore.setState({
        organizations: [organization],
        resources: [],
    });

    const stateBefore = useStore.getState();
    stateBefore.updateOrganizationDataServiceTokens('', [organization.dataServices[0]!.id], {
        accessToken: 'new-access',
    });

    const stateAfter = useStore.getState();
    expect(stateAfter).toBe(stateBefore);
    expect(stateAfter.organizations[0]).toEqual(organization);
});
