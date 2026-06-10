import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { screen } from '@testing-library/react';
import { uniqueId } from 'lodash';
import { expect, test } from 'vitest';
import { EmptyValue } from './EmptyValue';

test('shows the value', () => {
    const value = uiFaker.emptyValue({
        label: uniqueId(faker.lorem.word()),
    });

    setupWithAppProviders(<EmptyValue value={value} />);

    expect(screen.getByTestId('description-term')).toHaveTextContent(value.label);
    expect(screen.getByTestId('description-details')).toHaveTextContent(value?.display as string);
});
