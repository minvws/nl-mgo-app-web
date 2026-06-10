import { expectPdfBlob } from '$test';
import { createSeededFaker } from '@minvws/mgo-utils/test/shared';
import { test } from 'vitest';
import { heading, text } from '../../elements/index.js';
import { pxToMm } from '../../transforms/index.js';
import { Element } from '../../types/index.js';
import { createPdf } from './createPdf.js';

test('01 - template with multiple pages', async () => {
    const faker = createSeededFaker(31);
    const pageTemplate: Element[] = [
        heading({
            size: 'md',
            text: faker.lorem.sentence(),
            margin: { bottom: pxToMm(16) },
        }),
        ...Array.from({ length: 30 }, (_, index) =>
            text({
                text: `${index + 1}: ${faker.lorem.paragraph()}`,
                margin: { bottom: pxToMm(8) },
            })
        ),
    ];

    const bytes = await createPdf({
        heading: faker.lorem.sentence(),
        generatedAtLabel: 'Saved on 1/1/2024 at 12:00:00',
        footer: faker.lorem.paragraph(),
        footerPaginationTemplate: 'Page {currentPage} of {totalPages}',
        elements: pageTemplate,
    });
    const blob = new Blob([bytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot('./fixtures/01-multiplePages.snap.pdf');
});
