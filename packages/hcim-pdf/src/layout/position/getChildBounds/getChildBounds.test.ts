import { expect, test } from 'vitest';
import { stack, text } from '../../../elements/index.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { getChildBounds } from './getChildBounds.js';

test('getChildBounds applies group padding and width', () => {
    const measured = measureElement(
        stack({
            padding: { top: 5, bottom: 5, left: 10, right: 20 },
            children: [text({ text: 'child' })],
        }),
        100
    );

    expect(getChildBounds(measured, 0, 10)).toEqual({
        x: 10,
        y: 15,
        width: 70,
        height: measured.height,
    });
});
