import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { type HealthUiGroup as HealthUiGroupData } from '@minvws/mgo-hcim-ui';
import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { HealthUiGroup } from './HealthUiGroup';

test('can handle empty group', () => {
    const group: HealthUiGroupData = {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        children: [],
    };

    setupWithAppProviders(<HealthUiGroup group={group} data-testid="ui-schema" />);

    const schema = screen.getByTestId('ui-schema');
    expect(schema).toBeVisible();
});

test('shows the label and children', () => {
    const group = {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        children: [
            {
                id: faker.string.uuid(),
                type: 'SINGLE_VALUE',
                label: faker.lorem.sentence(),
                value: { display: faker.lorem.sentence() },
            },
        ],
    } as const satisfies HealthUiGroupData;

    setupWithAppProviders(<HealthUiGroup group={group} data-testid="ui-schema" />);

    screen.getByRole('heading', {
        level: 2,
        name: group.label,
    });

    expect(screen.getByTestId('description-term')).toHaveTextContent(
        group.children[0].label as string
    );
    expect(screen.getByTestId('description-details')).toHaveTextContent(
        group.children[0].value?.display as string
    );
});

test('does not render the label if it is undefined', () => {
    const group: HealthUiGroupData = {
        id: faker.string.uuid(),
        label: undefined,
        children: [
            {
                id: faker.string.uuid(),
                type: 'SINGLE_VALUE',
                label: faker.lorem.sentence(),
                value: { display: faker.lorem.sentence() },
            },
        ],
    };

    setupWithAppProviders(<HealthUiGroup group={group} data-testid="ui-schema" />);

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
});
