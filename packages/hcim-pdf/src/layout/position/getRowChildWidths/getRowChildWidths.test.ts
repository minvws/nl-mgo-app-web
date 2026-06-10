import { expect, test } from 'vitest';
import { getRowChildWidths } from './getRowChildWidths.js';

test('returns empty array when child count is zero', () => {
    expect(getRowChildWidths(100, 0)).toEqual([]);
});

test('splits width equally when column widths are missing or invalid', () => {
    expect(getRowChildWidths(100, 2)).toEqual([50, 50]);
    expect(getRowChildWidths(100, 2, [40])).toEqual([50, 50]);
    expect(getRowChildWidths(100, 2, [0, 50])).toEqual([50, 50]);
});

test('uses fixed and fill column widths when valid', () => {
    expect(getRowChildWidths(100, 2, [30, 30])).toEqual([30, 30]);
    expect(getRowChildWidths(100, 2, ['fill', 'fill'])).toEqual([50, 50]);
    expect(getRowChildWidths(100, 2, [40, 'fill'])).toEqual([40, 60]);
});
