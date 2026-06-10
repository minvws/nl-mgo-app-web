import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { HealthUiSchema } from '../../../../src/types/schema.js';
import { healthUiGroup } from './healthUiGroup.js';

export const healthUiSchema = createSeededMockFactory<HealthUiSchema>((faker) => {
    const label = faker.lorem.sentence();
    const groupCount = faker.number.int({ min: 1, max: 4 });

    return {
        label,
        children: Array.from({ length: groupCount }, (_, index) => ({
            ...healthUiGroup.withFaker(faker)(),
            label: index > 0 ? faker.lorem.sentence() : undefined,
        })),
    };
});
