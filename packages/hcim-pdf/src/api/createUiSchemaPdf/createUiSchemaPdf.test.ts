import { expectPdfBlob } from '$test';
import { Faker } from '@faker-js/faker';
import { HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { createSeededFaker } from '@minvws/mgo-utils/test/shared';
import { test } from 'vitest';
import { createUiSchemaPdf } from './createUiSchemaPdf.js';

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

test('01: generates PDF from a single ui schema', async () => {
    const faker = createSeededFaker(1);
    const schema = uiFaker.healthUiSchema.withFaker(faker)();

    const bytes = await createUiSchemaPdf({
        schema,
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        footer: faker.lorem.sentence(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
    });
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/01-singleUiSchema.snap.pdf');
});

test('02: generates PDF from a large ui schema', async () => {
    const faker = createSeededFaker(1);
    const schema = mockLargeUiSchema(faker);

    const bytes = await createUiSchemaPdf({
        schema,
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        footer: faker.lorem.sentence(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
    });
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/02-largeUiSchema.snap.pdf');
});

test('03: handles all ui elements', async () => {
    const faker = createSeededFaker(45);
    const schema = {
        ...uiFaker.healthUiSchema.withFaker(faker)(),
        children: [
            {
                children: [
                    {
                        ...uiFaker.singleValue.withFaker(faker)({
                            label: 'Single Value',
                        }),
                    },
                    {
                        ...uiFaker.multipleValues.withFaker(faker)({
                            label: 'Multiple Values',
                        }),
                    },
                    {
                        ...uiFaker.multipleGroupedValues.withFaker(faker)({
                            label: 'Multiple Grouped Values',
                        }),
                    },
                    {
                        ...uiFaker.referenceValue.withFaker(faker)({
                            label: 'Reference Value',
                        }),
                    },
                    {
                        ...uiFaker.downloadLink.withFaker(faker)({
                            label: 'Download Link',
                        }),
                    },
                    {
                        ...uiFaker.downloadBinary.withFaker(faker)({
                            label: 'Download Binary',
                        }),
                    },
                    {
                        ...uiFaker.referenceLink.withFaker(faker)({
                            label: 'Reference Link',
                        }),
                    },
                ],
            },
        ],
    };

    const bytes = await createUiSchemaPdf({
        schema,
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        footer: faker.lorem.sentence(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
    });
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/03-allUiElements.snap.pdf');
});
