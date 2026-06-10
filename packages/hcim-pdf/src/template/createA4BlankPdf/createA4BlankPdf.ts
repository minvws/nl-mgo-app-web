import { BlankPdf } from '@pdfme/common';
import { pxToMm } from '../../transforms/index.js';

export function createA4BlankPdf(): BlankPdf {
    return {
        width: 210,
        height: 297,
        padding: [pxToMm(28), pxToMm(28), pxToMm(28), pxToMm(28)],
    };
}
