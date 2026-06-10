import { test, expect } from 'vitest';
import { pageBreak } from '../../../directives/index.js';
import { card, image, text } from '../../../elements/index.js';
import { pdfContentBounds } from '../../bounds/pdfContentBounds/pdfContentBounds.js';
import { createA4BlankPdf } from '../../../template/createA4BlankPdf/createA4BlankPdf.js';
import { paginateElements } from './paginateElements.js';

const bounds = pdfContentBounds(createA4BlankPdf());

test('returns a single page when there are no directives', () => {
    const pages = paginateElements([text({ text: 'first' }), text({ text: 'second' })], bounds);

    expect(pages).toHaveLength(1);
    expect(pages[0]).toHaveLength(2);
});

test('splits into pages on page-break directives', () => {
    const pages = paginateElements(
        [text({ text: 'first' }), pageBreak(), text({ text: 'second' })],
        bounds
    );

    expect(pages).toHaveLength(2);
    expect(pages[0]).toHaveLength(1);
    expect(pages[1]).toHaveLength(1);
});

test('ignores leading, trailing and consecutive page-break directives', () => {
    const pages = paginateElements(
        [
            pageBreak(),
            text({ text: 'first' }),
            pageBreak(),
            pageBreak(),
            text({ text: 'second' }),
            pageBreak(),
        ],
        bounds
    );

    expect(pages).toHaveLength(2);
    expect(pages[0]).toHaveLength(1);
    expect(pages[1]).toHaveLength(1);
});

test('returns no pages for empty input', () => {
    const pages = paginateElements([], bounds);

    expect(pages).toHaveLength(0);
});

test('splits oversized root stack groups before pagination', () => {
    const oversizedCard = card({
        children: Array.from({ length: 60 }, (_, index) =>
            text({ text: `${index + 1}: ${'long content '.repeat(20)}` })
        ),
    });

    const pages = paginateElements([oversizedCard], bounds);
    const rootElements = pages.flat();

    expect(rootElements.length).toBeGreaterThan(1);
    expect(rootElements.every((element) => element.type === 'card')).toBe(true);
});

test('keeps page-break chunking when splitting oversized stack groups', () => {
    const oversizedCard = card({
        children: Array.from({ length: 60 }, (_, index) =>
            text({ text: `${index + 1}: ${'long content '.repeat(20)}` })
        ),
    });

    const pages = paginateElements([text({ text: 'first' }), pageBreak(), oversizedCard], bounds);

    expect(pages[0]).toHaveLength(1);
    expect(pages[0][0].type).toBe('text');
    expect(
        pages
            .slice(1)
            .flat()
            .every((element) => element.type === 'card')
    ).toBe(true);
});

test('uses remaining page space for first fragment of an oversized stack group', () => {
    const leadInContent = [text({ text: `lead in ${'content '.repeat(20)}` })];
    const oversizedCard = card({
        children: Array.from({ length: 140 }, (_, index) =>
            text({ text: `${index + 1}: ${'item '.repeat(3)}` })
        ),
    });

    const pages = paginateElements([...leadInContent, oversizedCard], bounds);

    expect(pages[0].some((element) => element.type === 'card')).toBe(true);
    expect(
        pages
            .slice(1)
            .flat()
            .some((element) => element.type === 'card')
    ).toBe(true);
});

test('clamps positioned element height to page max height', () => {
    const oversizedImage = image({
        dataUrl:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAoMBgQfN6eQAAAAASUVORK5CYII=',
        width: bounds.width,
        height: bounds.height + 50,
    });

    const pages = paginateElements([oversizedImage], bounds);

    expect(pages).toHaveLength(1);
    expect(pages[0]).toHaveLength(1);
    expect(pages[0][0].height).toBe(bounds.height);
});
