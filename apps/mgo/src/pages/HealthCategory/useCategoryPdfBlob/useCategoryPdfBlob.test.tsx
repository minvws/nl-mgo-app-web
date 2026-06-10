import { TestAppProviders } from '$test/helpers';
import { Resource } from '$/store';
import { renderHook } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { HealthSubCategory, useCategoryPdfBlob } from './useCategoryPdfBlob';

const mockCreateCategoryPdf = vi.fn().mockResolvedValue(new Uint8Array([1, 2, 3]));

vi.mock('@minvws/mgo-hcim-pdf', () => ({
    createCategoryPdf: mockCreateCategoryPdf,
}));

const hoisted = vi.hoisted(() => ({
    getSummary: vi.fn(),
}));

vi.mock('$/hooks', () => ({
    useHcim: vi.fn(() => ({
        getSummary: hoisted.getSummary,
    })),
}));

beforeEach(() => {
    vi.clearAllMocks();
});

test('createCategoryPdfBlob generates PDF', async () => {
    const categoryHeading = 'Category heading';
    const resourceA = { id: 'resource-a' } as Resource;
    const resourceB = { id: 'resource-b' } as Resource;
    const uiSchema = { label: 'Schema', children: [] };
    hoisted.getSummary.mockImplementation((resource: Resource) =>
        resource === resourceA ? uiSchema : null
    );

    const subCategories: HealthSubCategory[] = [
        {
            heading: 'common.cancel',
            resources: [resourceA, resourceB],
        },
    ];

    const { result } = renderHook(() => useCategoryPdfBlob(), {
        wrapper: (props) => <TestAppProviders {...props} />,
    });

    const blob = await result.current.createCategoryPdfBlob({ categoryHeading, subCategories });

    expect(blob).toBeInstanceOf(Blob);
    expect(mockCreateCategoryPdf).toHaveBeenCalledTimes(1);
    expect(hoisted.getSummary).toHaveBeenCalledTimes(2);
    const [args] = mockCreateCategoryPdf.mock.calls[0];
    expect(args.heading).toBe(categoryHeading);
    expect(args.subCategories).toEqual([
        expect.objectContaining({
            heading: expect.any(String),
            schemas: [uiSchema],
        }),
    ]);
});

test('createCategoryPdfBlob throws error when no categories are given', async () => {
    const categoryHeading = 'Category heading';

    const { result } = renderHook(() => useCategoryPdfBlob(), {
        wrapper: (props) => <TestAppProviders {...props} />,
    });

    await expect(
        result.current.createCategoryPdfBlob({
            categoryHeading,
        })
    ).rejects.toThrow();
});
