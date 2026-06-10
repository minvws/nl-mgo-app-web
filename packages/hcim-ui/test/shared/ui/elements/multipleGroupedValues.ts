import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { MultipleGroupedValues } from '../../../../src/types/schema.js';
import { displayValue } from './displayValue.js';

export const multipleGroupedValues = createSeededMockFactory<MultipleGroupedValues>((faker) => {
    const groupCount = faker.number.int({ min: 2, max: 3 });
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'MULTIPLE_GROUPED_VALUES',
        value: Array.from({ length: groupCount }, () => {
            const itemCount = faker.number.int({ min: 2, max: 4 });
            return Array.from({ length: itemCount }, () => displayValue.withFaker(faker)());
        }),
    };
});
