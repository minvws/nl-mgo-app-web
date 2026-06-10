import { expect, test } from 'vitest';
import { pxToMm } from './pxToMm.js';

test('converts A4 design pixels to millimeters', () => {
    expect(pxToMm(28)).toBeCloseTo(9.8778, 4);
});
