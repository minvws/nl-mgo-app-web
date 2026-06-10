import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { HealthUiGroup } from '../../../../src/types/schema.js';
import { uiElement } from '../elements/uiElement.js';

export const healthUiGroup = createSeededMockFactory<HealthUiGroup>((faker) => {
    const label = faker.lorem.sentence();
    const childCount = faker.number.int({ min: 1, max: 6 });

    return {
        id: label,
        label,
        children: Array.from({ length: childCount }, () => uiElement.withFaker(faker)()),
    };
});
