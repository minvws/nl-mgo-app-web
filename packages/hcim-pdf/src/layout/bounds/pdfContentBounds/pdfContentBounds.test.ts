import { BlankPdf } from '@pdfme/common';
import { expect, test } from 'vitest';
import { pdfContentBounds } from './pdfContentBounds.js';

test('pdfContentBounds', () => {
    const basePdf: BlankPdf = {
        width: 210,
        height: 297,
        padding: [10, 20, 30, 40],
    };

    expect(pdfContentBounds(basePdf)).toEqual({
        x: 40,
        y: 10,
        width: 150,
        height: 257,
    });
});
