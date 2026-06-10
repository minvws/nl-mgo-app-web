import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { MultipleValues } from '../../../../src/types/schema.js';
import { displayValue } from './displayValue.js';

export const multipleValues = createSeededMockFactory<MultipleValues>((faker) => {
    const valueCount = faker.number.int({ min: 2, max: 3 });
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'MULTIPLE_VALUES',
        value: Array.from({ length: valueCount }, () => displayValue.withFaker(faker)()),
    };
});
