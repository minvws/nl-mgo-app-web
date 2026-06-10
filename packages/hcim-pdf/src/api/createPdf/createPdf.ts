import { generate } from '@pdfme/generator';
import { image as imagePlugin, rectangle, text as textPlugin } from '@pdfme/schemas';
import { pageHeader } from '../../elements/index.js';
import { fonts } from '../../fonts/index.js';
import { pdfContentBounds } from '../../layout/bounds/pdfContentBounds/pdfContentBounds.js';
import { paginateElements } from '../../layout/pagination/paginateElements/paginateElements.js';
import { collectSchemas } from '../../layout/schema/collectSchemas/collectSchemas.js';
import { createBasePdfWithFooter } from '../../template/createBasePdfWithFooter/createBasePdfWithFooter.js';
import { pxToMm } from '../../transforms/index.js';
import { Directive, Element } from '../../types/index.js';

export type CreatePdfOptions = {
    readonly heading: string;
    readonly generatedAtLabel: string;
    readonly footer: string;
    readonly footerPaginationTemplate: string;
    elements: (Element | Directive)[];
};

export async function createPdf({
    heading,
    generatedAtLabel,
    footer,
    footerPaginationTemplate,
    elements,
}: CreatePdfOptions) {
    const basePdf = createBasePdfWithFooter({ footer, footerPaginationTemplate });
    const bounds = pdfContentBounds(basePdf);
    const header = pageHeader({
        heading,
        generatedAt: generatedAtLabel,
        margin: { bottom: pxToMm(16) },
    });

    const paginatedPositionedElements = paginateElements([header, ...elements], bounds);
    const schemas = paginatedPositionedElements.map((page) => collectSchemas(page));

    return generate({
        template: { basePdf, schemas },
        plugins: { text: textPlugin, rectangle, image: imagePlugin },
        options: { font: fonts },
        inputs: [{}],
    });
}
