import { faker } from '@faker-js/faker';
import { expect, test } from 'vitest';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { subCategoryToElements } from './subCategory.js';

test('returns heading and schema card when schemas are present', () => {
    const elements = subCategoryToElements(
        {
            heading: faker.lorem.words(3),
            schemas: [uiFaker.healthUiSchema({ children: [] })],
        },
        faker.lorem.sentence()
    );

    expect(elements.map((element) => element.type)).toEqual(['heading', 'card']);
});

test('returns heading and no-data card when schemas are empty', () => {
    const elements = subCategoryToElements(
        { heading: faker.lorem.words(3), schemas: [] },
        faker.lorem.sentence()
    );

    expect(elements.map((element) => element.type)).toEqual(['heading', 'card']);
});
