import { BlankPdf } from '@pdfme/common';
import { pageFooter } from '../../elements/index.js';
import { pdfContentBounds } from '../../layout/bounds/pdfContentBounds/pdfContentBounds.js';
import { positionElements } from '../../layout/position/positionElements/positionElements.js';
import { shiftElementY } from '../../layout/position/shiftElementY/shiftElementY.js';
import { collectSchemas } from '../../layout/schema/collectSchemas/collectSchemas.js';
import { pxToMm } from '../../transforms/index.js';
import { PositionedGroup } from '../../types/elements.js';
import { isTextLeaf } from '../../types/index.js';
import { createA4BlankPdf } from '../createA4BlankPdf/createA4BlankPdf.js';

export type CreateLayoutProps = {
    footer: string;
    footerPaginationTemplate: string;
};

export function createBasePdfWithFooter({
    footer,
    footerPaginationTemplate,
}: CreateLayoutProps): BlankPdf {
    const basePdf = createA4BlankPdf();
    const contentBounds = pdfContentBounds(basePdf);
    const [_paddingTop, _paddingRight, paddingBottom] = basePdf.padding;

    const paginationTextDuringMeasurements = footerPaginationTemplate
        .replace('{currentPage}', '99')
        .replace('{totalPages}', '99');
    const footerElement = pageFooter({
        margin: { top: pxToMm(16) },
        text: footer,
        paginationTemplate: paginationTextDuringMeasurements,
    });

    const [positionedMeasuredFooter] = positionElements([footerElement], contentBounds);
    const targetY = basePdf.height - paddingBottom - positionedMeasuredFooter.height;
    const bottomAlignedFooter = shiftElementY(
        positionedMeasuredFooter,
        targetY - positionedMeasuredFooter.y
    ) as PositionedGroup;

    const pagination = bottomAlignedFooter.children.find(
        (child) => child.type === 'footer-pagination'
    );

    /* v8 ignore else -- @preserve */
    if (pagination?.type === 'footer-pagination' && isTextLeaf(pagination)) {
        pagination.schema.content = footerPaginationTemplate;
    }

    basePdf.staticSchema = collectSchemas([bottomAlignedFooter]);
    basePdf.padding[2] += positionedMeasuredFooter.height + positionedMeasuredFooter.margin.top;

    return basePdf;
}
