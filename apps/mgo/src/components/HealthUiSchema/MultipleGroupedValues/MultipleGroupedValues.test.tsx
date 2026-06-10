import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { type MultipleGroupedValues as MultipleGroupedValuesData } from '@minvws/mgo-hcim-ui';
import { screen, within } from '@testing-library/react';
import { uniqueId } from 'lodash';
import { expect, test } from 'vitest';
import { MultipleGroupedValues } from './MultipleGroupedValues';

test('shows all values', () => {
    const value = {
        id: faker.string.uuid(),
        label: uniqueId(faker.lorem.word()),
        value: [[{ display: faker.lorem.word() }, { display: faker.lorem.word() }]],
        type: 'MULTIPLE_GROUPED_VALUES',
    } satisfies MultipleGroupedValuesData;

    setupWithAppProviders(<MultipleGroupedValues value={value} />);

    expect(screen.getByTestId('description-term')).toHaveTextContent(value.label);
    const details = screen.getByTestId('description-details');
    expect(within(details).getByText(value.value?.[0][0].display as string)).toBeVisible();
    expect(within(details).getByText(value.value?.[0][1].display as string)).toBeVisible();
});
