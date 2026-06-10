import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { DownloadBinary } from '../../../../src/types/schema.js';

export const downloadBinary = createSeededMockFactory<DownloadBinary>((faker) => {
    return {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'DOWNLOAD_BINARY',
        reference: faker.lorem.sentence(),
    };
});
