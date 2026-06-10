import { expectPdfBlob } from '$test';
import { Faker } from '@faker-js/faker';
import { HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { createSeededFaker } from '@minvws/mgo-utils/test/shared';
import { test } from 'vitest';
import { createCategoryPdf, CreateCategoryPdfOptions, SubCategory } from './createCategoryPdf.js';

function mockSubCategory(faker: Faker, headingPrefix: string = ''): SubCategory {
    const schemaCount = faker.number.int({ min: 1, max: 4 });
    return {
        heading: `${headingPrefix} ${faker.lorem.sentence()}`,
        schemas: Array.from({ length: schemaCount }, (_, index) => {
            return uiFaker.healthUiSchema.withFaker(faker)({
                label: `Schema ${index + 1}: ${faker.lorem.sentence()}`,
            });
        }),
    };
}

function mockLargeUiSchema(faker: Faker, labelPrefix: string = ''): HealthUiSchema {
    const groupCount = faker.number.int({ min: 4, max: 10 });
    return {
        label: `${labelPrefix} ${faker.lorem.sentence()}`,
        children: Array.from({ length: groupCount }, (_, index) => {
            const childCount = faker.number.int({ min: 4, max: 10 });
            return {
                label: index > 0 ? `${index + 1}. ${faker.lorem.sentence()}` : undefined,
                children: Array.from({ length: childCount }, uiFaker.uiElement.withFaker(faker)),
            };
        }),
    };
}

test('01: generates PDF with multiple categories', async () => {
    const faker = createSeededFaker(1);
    const props: CreateCategoryPdfOptions = {
        heading: faker.lorem.sentence(),
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        noDataMessage: faker.lorem.sentence(),
        subCategories: [
            mockSubCategory(faker, 'Category 1:'),
            mockSubCategory(faker, 'Category 2:'),
            mockSubCategory(faker, 'Category 3:'),
        ],
        footer: faker.lorem.sentence(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
    };

    const bytes = await createCategoryPdf(props);
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/01-multipleCategories.snap.pdf');
});

test('02: handles empty categories', async () => {
    const faker = createSeededFaker(3);
    const props: CreateCategoryPdfOptions = {
        heading: faker.lorem.sentence(),
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        noDataMessage: faker.lorem.sentence(),
        subCategories: [
            {
                ...mockSubCategory(faker, 'Category 1:'),
                schemas: [],
            },
            {
                ...mockSubCategory(faker, 'Category 2:'),
                schemas: [],
            },
            mockSubCategory(faker, 'Category 3:'),
        ],
        footer: faker.lorem.sentence(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
    };

    const bytes = await createCategoryPdf(props);
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/02-emptyCategories.snap.pdf');
});

test('03: handles pagination correctly when dealing with large ui schemas', async () => {
    const faker = createSeededFaker(83);
    const props: CreateCategoryPdfOptions = {
        heading: faker.lorem.sentence(),
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        noDataMessage: faker.lorem.sentence(),
        subCategories: [
            {
                heading: `Category 1: ${faker.lorem.sentence()}`,
                schemas: [
                    mockLargeUiSchema(faker, 'Schema 1:'),
                    mockLargeUiSchema(faker, 'Schema 2:'),
                    mockLargeUiSchema(faker, 'Schema 3:'),
                    mockLargeUiSchema(faker, 'Schema 4:'),
                ],
            },
            {
                heading: `Category 2: ${faker.lorem.sentence()}`,
                schemas: [
                    mockLargeUiSchema(faker, 'Schema 5:'),
                    mockLargeUiSchema(faker, 'Schema 6:'),
                ],
            },
        ],
        footer: faker.lorem.sentence(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
    };

    const bytes = await createCategoryPdf(props);
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/03-largeUiSchemas.snap.pdf');
});
