import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { SubcategoryListView } from './SubcategoryListView';

vi.mock('$/intl');

vi.mock('$/hooks', () => ({
    useHcim: () => ({
        getCard: (resource: { id: string }) => ({
            title: `title-${resource.id}`,
            description: `description-${resource.id}`,
        }),
    }),
}));

test('renders all subcategories with a resource list', () => {
    const category = {
        subcategories: [
            {
                id: 'first-subcategory',
                heading: 'test.subcategory.one',
                resources: [
                    faker.custom.resource({
                        id: 'resource-a',
                        slug: 'resource-a',
                    }),
                ],
            },
            {
                id: 'second-subcategory',
                heading: 'test.subcategory.two',
                resources: [
                    faker.custom.resource({
                        id: 'resource-b',
                        slug: 'resource-b',
                    }),
                    faker.custom.resource({
                        id: 'resource-c',
                        slug: 'resource-c',
                    }),
                ],
            },
        ],
    };

    setupWithAppProviders(<SubcategoryListView category={category as never} />);

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('title-resource-a')).toBeInTheDocument();
    expect(screen.getByText('title-resource-b')).toBeInTheDocument();
    expect(screen.getByText('title-resource-c')).toBeInTheDocument();
});
