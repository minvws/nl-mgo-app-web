import { getHealthCategoryConfigs } from '$/config';
import { HealthCategoryQuery } from '$/hooks/useHealthCategoriesQuery/useHealthCategoriesQuery';
import { Navigate, useParamsData } from '$/routing';
import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { appMessage, AppMessagesIds } from '@minvws/mgo-intl/test/shared';
import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test, vi, type MockedFunction } from 'vitest';
import { HealthCategory } from './HealthCategory';

const healthCategories = getHealthCategoryConfigs();

vi.mock('$/routing/useParamsData/useParamsData');
vi.mock('$/routing/Navigate');

const mockUseParamsData = useParamsData as MockedFunction<typeof useParamsData>;
const mockNavigate = Navigate as MockedFunction<typeof Navigate>;

const hoisted = vi.hoisted(() => ({
    useHealthCategoriesQuery:
        vi.fn<
            (typeof import('$/hooks/useHealthCategoriesQuery/useHealthCategoriesQuery'))['useHealthCategoriesQuery']
        >(),
    useRetryQuery: vi.fn(),
    useFailedAndPausedHealthQueries: vi.fn(),
    createCategoryPdfBlob: vi.fn(async () => new Blob(['pdf'])),
}));

vi.mock('$/hooks', async (importOriginal) => {
    const mod = await importOriginal<typeof import('$/hooks')>();

    return {
        ...mod,
        useHealthCategoriesQuery: hoisted.useHealthCategoriesQuery,
        useRetryQuery: hoisted.useRetryQuery,
        useFailedAndPausedHealthQueries: hoisted.useFailedAndPausedHealthQueries,
    };
});

vi.mock('./useCategoryPdfBlob/useCategoryPdfBlob', () => ({
    useCategoryPdfBlob: () => ({
        createCategoryPdfBlob: hoisted.createCategoryPdfBlob,
    }),
}));

vi.mock('$/components/PdfDownloadLink/PdfDownloadLink');

beforeEach(() => {
    hoisted.createCategoryPdfBlob.mockClear();

    mockUseParamsData.mockImplementation(() => ({
        organization: undefined,
        healthCategory: healthCategories[0],
        resource: undefined,
    }));

    hoisted.useHealthCategoriesQuery.mockImplementation(() => [
        {
            category: mockHealthCategoryWithResources(),
            isLoading: false,
            isError: false,
            isEmpty: false,
            isPaused: false,
            retry: vi.fn(),
        },
    ]);

    hoisted.useRetryQuery.mockImplementation(() => ({
        retry: vi.fn(),
        isRetrying: false,
    }));

    hoisted.useFailedAndPausedHealthQueries.mockImplementation(() => ({
        failedQueryHashes: [faker.lorem.word()],
        hasFailedQueries: false,
        retry: vi.fn(),
        isRetrying: false,
        isPaused: false,
    }));
});

function mockHealthCategoryWithResources(): HealthCategoryQuery['category'] {
    return {
        ...healthCategories[0],
        subcategories: healthCategories[0].subcategories.map((subcategory) => ({
            ...subcategory,
            resources: [],
        })),
    };
}

test('show loading state', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: true,
        isError: false,
        isEmpty: false,
        isPaused: false,
        retry: vi.fn(),
    };

    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    setupWithAppProviders(<HealthCategory />);

    screen.getByRole('heading', {
        name: appMessage(healthCategoryQuery.category.heading as AppMessagesIds),
        level: 1,
    });

    expect(screen.getByRole('progressbar')).toBeVisible();
});

test('exports category pdf with heading and subcategories', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: false,
        isEmpty: false,
        isPaused: false,
        retry: vi.fn(),
    };

    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    const { user } = setupWithAppProviders(<HealthCategory />);

    await user.click(screen.getByRole('button', { name: appMessage('export_pdf.menu.save_pdf') }));

    expect(hoisted.createCategoryPdfBlob).toHaveBeenCalledOnce();
    expect(hoisted.createCategoryPdfBlob).toHaveBeenCalledWith({
        categoryHeading: appMessage(healthCategoryQuery.category.heading as AppMessagesIds),
        subCategories: healthCategoryQuery.category.subcategories,
    });
});

test('shows category content', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: false,
        isEmpty: false,
        isPaused: false,
        retry: vi.fn(),
    };

    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    setupWithAppProviders(<HealthCategory />);

    screen.getByRole('heading', {
        name: appMessage(healthCategoryQuery.category.heading as AppMessagesIds),
        level: 1,
    });

    screen.getByRole('heading', {
        name: appMessage(healthCategoryQuery.category.subcategories[0].heading as AppMessagesIds),
        level: 2,
    });
});

test('applies an organization filter if there is one', async () => {
    const organization = faker.custom.healthcareOrganization();
    mockUseParamsData.mockImplementation(() => ({
        organization,
        healthCategory: healthCategories[0],
        resource: undefined,
    }));

    setupWithAppProviders(<HealthCategory />);
    expect(hoisted.useHealthCategoriesQuery).toHaveBeenCalledWith({
        categories: [healthCategories[0]],
        organizations: [organization],
    });
});

test('does not apply an organization filter if there is no organization slug', async () => {
    setupWithAppProviders(<HealthCategory />);
    expect(hoisted.useHealthCategoriesQuery).toHaveBeenCalledWith({
        categories: [healthCategories[0]],
        organizations: [],
    });
});

test('shows not found page if healthcategory is not found', async () => {
    mockUseParamsData.mockImplementation(() => ({
        organization: undefined,
        healthCategory: undefined,
        resource: undefined,
    }));

    setupWithAppProviders(<HealthCategory />);

    const heading = screen.getByRole('heading', {
        name: appMessage(`not_found.heading`),
        level: 1,
    });

    expect(heading).toBeVisible();
});

test('shows category query error', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: true,
        isEmpty: false,
        isPaused: false,
        retry: vi.fn(),
    };
    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    setupWithAppProviders(<HealthCategory />);

    expect(
        screen.getByRole('heading', {
            name: appMessage(healthCategoryQuery.category.heading as AppMessagesIds),
            level: 1,
        })
    ).toBeInTheDocument();

    expect(screen.getByText(appMessage('common.data_not_retrieved_heading'))).toBeInTheDocument();
});

test('do not show category query error popup when category is empty', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: true,
        isEmpty: true,
        isPaused: false,
        retry: vi.fn(),
    };
    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    setupWithAppProviders(<HealthCategory />);

    expect(
        screen.queryByText(appMessage('common.data_not_retrieved_subheading'))
    ).not.toBeInTheDocument();
});

test('shows category empty', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: false,
        isEmpty: true,
        isPaused: false,
        retry: vi.fn(),
    };
    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    setupWithAppProviders(<HealthCategory />);

    screen.getByRole('heading', {
        name: appMessage(healthCategoryQuery.category.heading as AppMessagesIds),
        level: 1,
    });

    screen.getByRole('heading', {
        name: appMessage('health_category.empty.heading'),
        level: 2,
    });
});

test('shows category error no data', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: true,
        isEmpty: true,
        isPaused: false,
        retry: vi.fn(),
    };

    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);
    hoisted.useRetryQuery.mockImplementation(() => ({
        retry: vi.fn(),
        isRetrying: true,
    }));

    setupWithAppProviders(<HealthCategory />);

    screen.getByRole('heading', {
        name: appMessage(healthCategoryQuery.category.heading as AppMessagesIds),
        level: 1,
    });

    expect(
        screen.getByRole('heading', {
            name: appMessage('health_category.errornodata.heading'),
            level: 2,
        })
    ).toBeInTheDocument();
});

test('redirects to the overview page if the organization was not found', async () => {
    mockUseParamsData.mockImplementation(() => ({
        organizationSlug: faker.lorem.slug(),
        organization: undefined,
        healthCategory: healthCategories[0],
        resource: undefined,
    }));

    setupWithAppProviders(<HealthCategory />);

    expect(mockNavigate.mock.calls[0][0]).toEqual({
        to: `/overzicht`,
    });
});

test('retry queries when clicking retry button', async () => {
    const healthCategoryQuery = {
        category: mockHealthCategoryWithResources(),
        isLoading: false,
        isError: true,
        isEmpty: true,
        isPaused: false,
        retry: vi.fn(),
    };
    hoisted.useHealthCategoriesQuery.mockImplementation(() => [healthCategoryQuery]);

    const retry = vi.fn();

    hoisted.useFailedAndPausedHealthQueries.mockImplementation(() => ({
        failedQueryHashes: [faker.lorem.word()],
        hasFailedQueries: true,
        retry,
        isRetrying: false,
    }));

    const { user } = setupWithAppProviders(<HealthCategory />);

    const heading = screen.getByRole('heading', {
        name: appMessage('health_category.errornodata.heading'),
    });

    const errorNoData = heading.closest('div');

    const retryButton = within(errorNoData as HTMLElement).getByRole('button', {
        name: appMessage('common.try_again'),
    });

    expect(
        screen.getByRole('heading', {
            name: appMessage('health_category.errornodata.heading'),
            level: 2,
        })
    ).toBeInTheDocument();

    expect(retryButton).toBeInTheDocument();

    await user.click(retryButton);

    expect(retry).toHaveBeenCalledTimes(1);
});
