import { expect, test } from 'vitest';
import { createA4BlankPdf } from '../createA4BlankPdf/createA4BlankPdf.js';
import { createBasePdfWithFooter } from './createBasePdfWithFooter.js';

test('createBasePdfWithFooter adds static footer schemas and increases bottom padding', () => {
    const footer = 'Disclaimer text';
    const footerPaginationTemplate = 'Page {currentPage} of {totalPages}';
    const blankPdf = createA4BlankPdf();

    const basePdf = createBasePdfWithFooter({ footer, footerPaginationTemplate });

    expect(basePdf.width).toBe(blankPdf.width);
    expect(basePdf.height).toBe(blankPdf.height);
    expect(basePdf.staticSchema?.length).toBeGreaterThan(0);
    expect(basePdf.padding[2]).toBeGreaterThan(blankPdf.padding[2]);
    expect(
        basePdf.staticSchema?.some((schema) => schema.type === 'text' && schema.content === footer)
    ).toBe(true);
    expect(
        basePdf.staticSchema?.some(
            (schema) => schema.type === 'text' && schema.content === footerPaginationTemplate
        )
    ).toBe(true);
});
