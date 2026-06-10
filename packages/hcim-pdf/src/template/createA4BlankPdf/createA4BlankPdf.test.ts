import { expect, test } from 'vitest';
import { createA4BlankPdf } from './createA4BlankPdf.js';

test('createA4BlankPdf returns a blank pdf', () => {
    const basePdf = createA4BlankPdf();

    expect(basePdf).toMatchObject({
        width: expect.any(Number),
        height: expect.any(Number),
        padding: expect.any(Array),
    });
});
