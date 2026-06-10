import { useResourceDetailsRoutePath } from '$/hooks';
import { type RoutePath } from '$/routing';
import { useStore, type Resource } from '$/store';
import { faker } from '$test/faker';
import { serializeHtmlForSnapshot, setupWithAppProviders } from '$test/helpers';
import { type HealthUiSchema as HealthUiSchemaData } from '@minvws/mgo-hcim-ui';
import { createSeededFaker } from '@minvws/mgo-utils/test/shared';
import { screen } from '@testing-library/react';
import { afterEach, expect, test, vi, type MockedFunction } from 'vitest';
import { useBinaryReference } from './DownloadBinary/useBinaryReference/useBinaryReference';
import { allUiElementTypesSchema } from './fixtures/allUiElementTypesSchema';
import { HealthUiSchema } from './HealthUiSchema';

const mockGetResourceByReferenceIdFn = vi.fn();
const mockUseResourceDetailsRoutePath = useResourceDetailsRoutePath as MockedFunction<
    typeof useResourceDetailsRoutePath
>;

vi.mock('./DownloadBinary/useBinaryReference/useBinaryReference', () => ({
    useBinaryReference: vi.fn(() => ({
        isError: false,
        isLoading: false,
        isEmpty: false,
        retryQuery: vi.fn(),
        binaryBlobUrl: `blob:mock-binary-url`,
    })),
}));

vi.mock('$/hooks', () => ({
    useResourceDetailsRoutePath: vi.fn(),
}));

vi.spyOn(useStore.use, 'getResourceByReferenceId').mockReturnValue(mockGetResourceByReferenceIdFn);

function mockResource(): Resource {
    return {
        mgoResource: {},
    } as Resource;
}

afterEach(() => {
    vi.mocked(useBinaryReference).mockReset();
    mockGetResourceByReferenceIdFn.mockReset();
    mockUseResourceDetailsRoutePath.mockReset();
    vi.spyOn(useStore.use, 'getResourceByReferenceId').mockReturnValue(
        mockGetResourceByReferenceIdFn
    );
});

test('shows schema', () => {
    const schema: HealthUiSchemaData = {
        label: faker.lorem.sentence(),
        children: [
            {
                id: faker.string.uuid(),
                label: faker.lorem.sentence(),
                children: [],
            },
        ],
    };

    setupWithAppProviders(<HealthUiSchema schema={schema} resource={mockResource()} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(schema.label);
    screen.getByRole('heading', {
        name: schema.children[0].label,
        level: 2,
    });
});

test('matches snapshot for all UiElement types', () => {
    const seededFaker = createSeededFaker(45);
    const schema = allUiElementTypesSchema(seededFaker);
    const resource = {
        slug: seededFaker.lorem.slug(),
        source: {
            endpointId: seededFaker.lorem.word(),
        },
    } as Resource;

    mockGetResourceByReferenceIdFn.mockReturnValue(resource);
    mockUseResourceDetailsRoutePath.mockReturnValue(
        `/overzicht/${seededFaker.lorem.slug()}/${resource.slug}/detail` as RoutePath
    );

    const { container } = setupWithAppProviders(
        <HealthUiSchema schema={schema} resource={resource} />
    );

    const html = serializeHtmlForSnapshot(container);
    expect(html).toMatchFileSnapshot('./fixtures/allUiElementTypes.snap.html');
});
