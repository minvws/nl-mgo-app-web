import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { ReferenceValue } from '../../../../src/types/schema.js';

export const referenceValue = createSeededMockFactory<ReferenceValue>((faker) => {
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'REFERENCE_VALUE',
        display: faker.lorem.sentence(),
        reference: `${faker.lorem.word()}/${faker.number.int()}`,
    };
});
