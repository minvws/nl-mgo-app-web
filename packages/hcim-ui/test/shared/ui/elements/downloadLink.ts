import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { DownloadLink } from '../../../../src/types/schema.js';

export const downloadLink = createSeededMockFactory<DownloadLink>((faker) => {
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'DOWNLOAD_LINK',
        url: faker.internet.url(),
    };
});
