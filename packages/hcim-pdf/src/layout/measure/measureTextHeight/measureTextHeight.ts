import { BaseSchema } from '../../../types/index.js';

const PT_TO_MM = 25.4 / 72;
const PDFME_TEXT_DEFAULT_FONT_SIZE_PT = 13;
const PDFME_TEXT_DEFAULT_LINE_HEIGHT = 1;
const DEFAULT_CHAR_WIDTH_RATIO = 0.51;
const BOLD_CHAR_WIDTH_MULTIPLIER = 1.05;
const WORD_SEGMENTER = new Intl.Segmenter(undefined, { granularity: 'word' });
const GRAPHEME_SEGMENTER = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

function estimateCharacterWidthRatio(character: string, isBold: boolean): number {
    const baseRatio = (() => {
        if (/\s/.test(character)) {
            return 0.31;
        }
        if (/[.,:;!|iIl'`]/.test(character)) {
            return 0.24;
        }
        if (/[W@%MwmQO0]/.test(character)) {
            return 0.74;
        }
        if (/[A-Z]/.test(character)) {
            return 0.58;
        }
        return DEFAULT_CHAR_WIDTH_RATIO;
    })();

    return isBold ? baseRatio * BOLD_CHAR_WIDTH_MULTIPLIER : baseRatio;
}

function estimateTextWidthMm(text: string, fontSizeMm: number, isBold: boolean): number {
    let widthMm = 0;
    for (const { segment } of GRAPHEME_SEGMENTER.segment(text)) {
        widthMm += estimateCharacterWidthRatio(segment, isBold) * fontSizeMm;
    }
    return widthMm;
}

function countWrappedLines(
    line: string,
    widthMm: number,
    fontSizeMm: number,
    isBold: boolean
): number {
    if (line.trim() === '') {
        return 1;
    }

    let lineCount = 1;
    let currentLineWidthMm = 0;
    const trimmedLine = line.trimEnd();

    for (const { segment } of WORD_SEGMENTER.segment(trimmedLine)) {
        const segmentWidthMm = estimateTextWidthMm(segment, fontSizeMm, isBold);

        if (currentLineWidthMm + segmentWidthMm < widthMm) {
            currentLineWidthMm += segmentWidthMm;
            continue;
        }

        if (segment.trim() === '') {
            lineCount++;
            currentLineWidthMm = 0;
            continue;
        }

        if (segmentWidthMm <= widthMm) {
            lineCount++;
            currentLineWidthMm = segmentWidthMm;
            continue;
        }

        for (const { segment: grapheme } of GRAPHEME_SEGMENTER.segment(segment)) {
            const graphemeWidthMm = estimateTextWidthMm(grapheme, fontSizeMm, isBold);
            if (currentLineWidthMm + graphemeWidthMm < widthMm) {
                currentLineWidthMm += graphemeWidthMm;
            } else {
                lineCount++;
                currentLineWidthMm = graphemeWidthMm;
            }
        }
    }

    return lineCount;
}

export function measureTextHeight(schema: BaseSchema<'text'>, availableWidth: number): number {
    const fontSizePt = schema.fontSize ?? PDFME_TEXT_DEFAULT_FONT_SIZE_PT;
    const lineHeight = schema.lineHeight ?? PDFME_TEXT_DEFAULT_LINE_HEIGHT;
    const isBold = schema.fontName === 'Helvetica-Bold';
    const fontSizeMm = fontSizePt * PT_TO_MM;
    const availableWidthMm = Math.max(availableWidth, fontSizeMm);
    const lineCount = (schema.content ?? '').split(/\r\n|\r|\n|\f|\v/g).reduce((total, line) => {
        return total + countWrappedLines(line, availableWidthMm, fontSizeMm, isBold);
    }, 0);
    return lineCount * fontSizeMm * lineHeight;
}
