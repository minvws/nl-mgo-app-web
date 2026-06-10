import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { EmptyValue } from '../../../../src/types/schema.js';

export const emptyValue = createSeededMockFactory<EmptyValue>((faker) => {
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'EMPTY_VALUE',
        display: faker.lorem.sentence(),
    };
});
