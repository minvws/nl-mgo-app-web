import { expect, test } from 'vitest';
import { row, stack } from '../../../elements/index.js';
import { measureGroupHeight } from './measureGroupHeight.js';

const zeroMargin = { top: 0, bottom: 0, left: 0, right: 0 };

test('sums stacked child heights with padding', () => {
    const element = stack({
        padding: { top: 5, bottom: 5, left: 0, right: 0 },
        children: [],
    });

    const height = measureGroupHeight(element, [
        { margin: { ...zeroMargin, top: 1, bottom: 2 }, height: 10 },
        { margin: zeroMargin, height: 15 },
    ]);

    expect(height).toBe(38);
});

test('uses tallest child height for row layout', () => {
    const element = row({ children: [] });

    const height = measureGroupHeight(element, [
        { margin: zeroMargin, height: 10 },
        { margin: zeroMargin, height: 30 },
    ]);

    expect(height).toBe(30);
});

test('returns padding only when there are no children', () => {
    const element = stack({
        padding: { top: 4, bottom: 6, left: 0, right: 0 },
        children: [],
    });

    expect(measureGroupHeight(element, [])).toBe(10);
});
