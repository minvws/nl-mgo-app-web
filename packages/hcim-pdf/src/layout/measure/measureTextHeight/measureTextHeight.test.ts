import { expectMeasuredOutlinesSnapshot } from '$test';
import { createSeededFaker } from '@minvws/mgo-utils/test/shared';
import { BlankPdf } from '@pdfme/common';
import { expect, test } from 'vitest';
import { createA4BlankPdf } from '../../../template/createA4BlankPdf/createA4BlankPdf.js';
import type { BaseSchema, ContentBounds, PdfSchemaElement } from '../../../types/index.js';
import { measureTextHeight } from './measureTextHeight.js';

const PT_TO_MM = 25.4 / 72;

type MeasuredTextOverviewInput = {
    content: string;
    fontName?: 'Helvetica' | 'Helvetica-Bold';
    fontSize: number;
    lineHeight: number;
};

function buildMeasuredTextOverview(
    items: MeasuredTextOverviewInput[],
    basePdf: BlankPdf
): { schema: PdfSchemaElement[]; outlines: ContentBounds[] } {
    const [top, right, bottom, left] = basePdf.padding;
    const contentWidth = basePdf.width - left - right;

    const schema: PdfSchemaElement[] = [];
    const outlines: ContentBounds[] = [];
    let cursorY = top;

    for (const [index, item] of items.entries()) {
        const itemSchema: BaseSchema<'text'> = {
            name: `text-${index}`,
            type: 'text',
            content: item.content,
            readOnly: true,
            fontSize: item.fontSize,
            fontName: item.fontName,
            lineHeight: item.lineHeight,
        };

        const height = measureTextHeight(itemSchema, contentWidth);
        if (cursorY + height > basePdf.height - bottom) {
            break;
        }

        schema.push({
            ...itemSchema,
            position: { x: left, y: cursorY },
            width: contentWidth,
            height,
        });
        outlines.push({ x: left, y: cursorY, width: contentWidth, height });
        cursorY += height + 3;
    }

    return { schema, outlines };
}

test('1: overview of measured text heights', async () => {
    const basePdf = createA4BlankPdf();
    const sentenceCounts = [1, 2, 3, 4, 6, 8, 12];
    const items: MeasuredTextOverviewInput[] = [];
    const faker = createSeededFaker(15);

    for (const sentenceCount of sentenceCounts) {
        items.push({
            content: faker.lorem.sentences(sentenceCount + 1),
            fontSize: 10,
            fontName: 'Helvetica',
            lineHeight: 1.2,
        });
    }
    const { schema, outlines } = buildMeasuredTextOverview(items, basePdf);

    await expectMeasuredOutlinesSnapshot({
        basePdf,
        schema,
        outlines,
        snapshotPath: './fixtures/1-line-overview.snap.pdf',
    });
});

test('2: overview of measured text heights - bold', async () => {
    const basePdf = createA4BlankPdf();
    const sentenceCounts = [1, 2, 3, 4, 6, 8, 12];
    const items: MeasuredTextOverviewInput[] = [];
    const faker = createSeededFaker(15);

    for (const sentenceCount of sentenceCounts) {
        items.push({
            content: faker.lorem.sentences(sentenceCount + 1),
            fontSize: 10,
            fontName: 'Helvetica-Bold',
            lineHeight: 1.2,
        });
    }
    const { schema, outlines } = buildMeasuredTextOverview(items, basePdf);

    await expectMeasuredOutlinesSnapshot({
        basePdf,
        schema,
        outlines,
        snapshotPath: './fixtures/2-line-overview-bold.snap.pdf',
    });
});

test('3: overview of measured text heights - sizes', async () => {
    const basePdf = createA4BlankPdf();
    const sentenceCounts = [1, 2, 3, 4, 6, 8, 12];
    const items: MeasuredTextOverviewInput[] = [];
    const faker = createSeededFaker(15);

    for (let i = 0; i <= sentenceCounts.length; i++) {
        const fontSize = i + 10;
        items.push({
            content: `${faker.lorem.sentences(sentenceCounts[i])}`,
            fontSize,
            fontName: 'Helvetica',
            lineHeight: 1.2,
        });
    }
    const { schema, outlines } = buildMeasuredTextOverview(items, basePdf);

    await expectMeasuredOutlinesSnapshot({
        basePdf,
        schema,
        outlines,
        snapshotPath: './fixtures/3-line-overview-sizes.snap.pdf',
    });
});

test('4: overview of measured text heights - sizes - bold', async () => {
    const basePdf = createA4BlankPdf();
    const sentenceCounts = [1, 2, 3, 4, 6, 8, 12];
    const items: MeasuredTextOverviewInput[] = [];
    const faker = createSeededFaker(10);

    for (let i = 0; i <= sentenceCounts.length; i++) {
        const fontSize = i + 10;
        items.push({
            content: `${faker.lorem.sentences(sentenceCounts[i])}`,
            fontSize,
            fontName: 'Helvetica-Bold',
            lineHeight: 1.2,
        });
    }
    const { schema, outlines } = buildMeasuredTextOverview(items, basePdf);

    await expectMeasuredOutlinesSnapshot({
        basePdf,
        schema,
        outlines,
        snapshotPath: './fixtures/4-line-overview-sizes-bold.snap.pdf',
    });
});

test('5: counts blank lines and uses schema defaults', () => {
    const fontSizeMm = 13 * PT_TO_MM;

    expect(
        measureTextHeight(
            {
                name: 'empty-line',
                type: 'text',
                readOnly: true,
                content: '\n',
                fontSize: 10,
                lineHeight: 1,
            },
            100
        )
    ).toBeCloseTo(2 * 10 * PT_TO_MM);

    expect(
        measureTextHeight(
            { name: 'defaults', type: 'text', readOnly: true } as BaseSchema<'text'>,
            100
        )
    ).toBeCloseTo(fontSizeMm);
});

test('6: wraps graphemes when a word exceeds available width', () => {
    const fontSize = 10;
    const lineHeight = 1.2;
    const fontSizeMm = fontSize * PT_TO_MM;

    expect(
        measureTextHeight(
            { name: 'wrap', type: 'text', readOnly: true, content: 'WW', fontSize, lineHeight },
            0
        )
    ).toBeCloseTo(2 * fontSizeMm * lineHeight);
});

test('7: measures varied characters and explicit line breaks', () => {
    const fontSize = 10;
    const lineHeight = 1;
    const fontSizeMm = fontSize * PT_TO_MM;

    const variedCharactersHeight = measureTextHeight(
        {
            name: 'chars',
            type: 'text',
            readOnly: true,
            content: '. i W A x',
            fontSize,
            lineHeight,
            fontName: 'Helvetica-Bold',
        },
        100
    );

    const multilineHeight = measureTextHeight(
        {
            name: 'breaks',
            type: 'text',
            readOnly: true,
            content: 'a\r\nb\rc\nd\fe\vg',
            fontSize,
            lineHeight,
        },
        100
    );

    expect(variedCharactersHeight).toBeCloseTo(fontSizeMm * lineHeight);
    expect(multilineHeight).toBeCloseTo(6 * fontSizeMm * lineHeight);
});

test('8: wraps at whitespace when the line is full', () => {
    const fontSize = 10;
    const lineHeight = 1;
    const fontSizeMm = fontSize * PT_TO_MM;

    const height = measureTextHeight(
        {
            name: 'spaces',
            type: 'text',
            readOnly: true,
            content: `${'a'.repeat(12)}     ${'b'.repeat(3)}`,
            fontSize,
            lineHeight,
        },
        fontSizeMm
    );

    expect(height).toBeGreaterThan(fontSizeMm * lineHeight);
});
