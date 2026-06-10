/* v8 ignore file -- @preserve */

import { b64toUint8Array } from '@pdfme/common';
import { HELVETICA_BOLD_B64 } from './helvetica-bold.base64.js';
import { HELVETICA_REGULAR_B64 } from './helvetica.base64.js';

export const fonts = {
    Helvetica: { data: b64toUint8Array(HELVETICA_REGULAR_B64), fallback: true },
    'Helvetica-Bold': { data: b64toUint8Array(HELVETICA_BOLD_B64) },
};

export type Font = keyof typeof fonts;
