import { expect, test } from 'vitest';
import { pxToPt } from './pxToPt.js';

test('converts A4 design pixels to points', () => {
    expect(pxToPt(10)).toBe(10);
});
