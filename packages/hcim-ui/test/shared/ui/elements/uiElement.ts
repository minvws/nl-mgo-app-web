import { createSeededMockFactory } from '@minvws/mgo-utils/test/shared';
import type { UiElement } from '../../../../src/types/schema.js';
import { downloadBinary } from './downloadBinary.js';
import { downloadLink } from './downloadLink.js';
import { emptyValue } from './emptyValue.js';
import { multipleGroupedValues } from './multipleGroupedValues.js';
import { multipleValues } from './multipleValues.js';
import { referenceLink } from './referenceLink.js';
import { referenceValue } from './referenceValue.js';
import { singleValue } from './singleValue.js';

export const uiElements = [
    emptyValue,
    singleValue,
    multipleValues,
    multipleGroupedValues,
    referenceValue,
    referenceLink,
    downloadLink,
    downloadBinary,
];

export const uiElement = createSeededMockFactory<UiElement>((faker) => {
    const factory = faker.helpers.arrayElement(uiElements);
    return factory.withFaker(faker)();
});
