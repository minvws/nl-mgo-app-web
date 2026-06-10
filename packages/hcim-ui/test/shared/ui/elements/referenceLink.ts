import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { ReferenceLink } from '../../../../src/types/schema.js';

export const referenceLink = createSeededMockFactory<ReferenceLink>((faker) => {
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'REFERENCE_LINK',
        reference: `${faker.lorem.word()}/${faker.number.int()}`,
    };
});
