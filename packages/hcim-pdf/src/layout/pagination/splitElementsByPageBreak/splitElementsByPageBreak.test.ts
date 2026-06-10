import { expect, test } from 'vitest';
import { pageBreak } from '../../../directives/index.js';
import { text } from '../../../elements/index.js';
import { splitElementsByPageBreak } from './splitElementsByPageBreak.js';

test('returns a single chunk when there are no page breaks', () => {
    const first = text({ text: 'first' });
    const second = text({ text: 'second' });

    const chunks = splitElementsByPageBreak([first, second]);

    expect(chunks).toEqual([[first, second]]);
});

test('splits elements on page-break directives', () => {
    const first = text({ text: 'first' });
    const second = text({ text: 'second' });

    const chunks = splitElementsByPageBreak([first, pageBreak(), second]);

    expect(chunks).toHaveLength(2);
    expect(chunks[0]).toEqual([first]);
    expect(chunks[1]).toEqual([second]);
});

test('ignores leading, trailing and consecutive page-break directives', () => {
    const first = text({ text: 'first' });
    const second = text({ text: 'second' });

    const chunks = splitElementsByPageBreak([
        pageBreak(),
        first,
        pageBreak(),
        pageBreak(),
        second,
        pageBreak(),
    ]);

    expect(chunks).toHaveLength(2);
    expect(chunks[0]).toEqual([first]);
    expect(chunks[1]).toEqual([second]);
});

test('returns no chunks for empty input', () => {
    expect(splitElementsByPageBreak([])).toEqual([]);
});
