import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { ResourceList } from './ResourceList';

vi.mock('$/hooks', () => ({
    useHcim: () => ({
        getCard: (resource: { id: string }) => ({
            title: `title-${resource.id}`,
            description: `description-${resource.id}`,
        }),
    }),
}));

test('renders resource cards in a list', () => {
    const resourceA = faker.custom.resource({
        id: 'resource-a',
        slug: 'resource-a',
    });
    const resourceB = faker.custom.resource({
        id: 'resource-b',
        slug: 'resource-b',
    });

    setupWithAppProviders(<ResourceList resources={[resourceA, resourceB]} />);

    expect(screen.getByText('title-resource-a')).toBeInTheDocument();
    expect(screen.getByText('title-resource-b')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
});
