import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { SingleValue } from '../../../../src/types/schema.js';
import { displayValue } from './displayValue.js';

export const singleValue = createSeededMockFactory<SingleValue>((faker) => {
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'SINGLE_VALUE',
        value: displayValue.withFaker(faker)(),
    };
});
