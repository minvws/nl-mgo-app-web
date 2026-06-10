import { BlankPdf } from '@pdfme/common';
import { ContentBounds } from '../../../types/index.js';

export function pdfContentBounds(basePdf: BlankPdf): ContentBounds {
    const [top, right, bottom, left] = basePdf.padding;
    return {
        x: left,
        y: top,
        width: basePdf.width - right - left,
        height: basePdf.height - top - bottom,
    };
}
