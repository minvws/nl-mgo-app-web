import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { type MultipleValues as MultipleValuesData } from '@minvws/mgo-hcim-ui';
import { screen, within } from '@testing-library/react';
import { uniqueId } from 'lodash';
import { expect, test } from 'vitest';
import { MultipleValues } from './MultipleValues';

test('shows multiple values', () => {
    const value = {
        id: faker.string.uuid(),
        label: uniqueId(faker.lorem.word()),
        value: [{ display: faker.lorem.word() }, { display: faker.lorem.word() }],
        type: 'MULTIPLE_VALUES',
    } satisfies MultipleValuesData;

    setupWithAppProviders(<MultipleValues value={value} />);

    expect(screen.getByTestId('description-term')).toHaveTextContent(value.label);
    const details = screen.getByTestId('description-details');
    expect(within(details).getByText(value.value?.[0].display as string)).toBeVisible();
    expect(within(details).getByText(value.value?.[1].display as string)).toBeVisible();
});

test('renders nothing when values is undefined', () => {
    const value = {
        id: faker.string.uuid(),
        label: uniqueId(faker.lorem.word()),
        value: undefined,
        type: 'MULTIPLE_VALUES',
    } satisfies MultipleValuesData;

    const { container } = setupWithAppProviders(<MultipleValues value={value} />);

    expect(screen.getByTestId('description-term')).toHaveTextContent(value.label);
    expect(container.querySelector('ul ul')).toBeNull();
});

test('renders nothing when values is not an array', () => {
    const value = {
        label: uniqueId(faker.lorem.word()),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        value: 'not-an-array' as any,
        type: 'MULTIPLE_VALUES',
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any as MultipleValuesData;

    const { container } = setupWithAppProviders(<MultipleValues value={value} />);

    expect(screen.getByTestId('description-term')).toHaveTextContent(value.label);
    expect(container.querySelector('ul ul')).toBeNull();
});
