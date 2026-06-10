import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { DisplayValue } from '../../../../src/types/schema.js';

export const displayValue = createSeededMockFactory<DisplayValue>((faker) => {
    return {
        display: faker.lorem.sentence(),
        code: faker.lorem.word(),
        system: faker.internet.url(),
    };
});
