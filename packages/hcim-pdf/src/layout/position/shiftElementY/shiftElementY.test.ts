import { expect, test } from 'vitest';
import { stack, text } from '../../../elements/index.js';
import { isGroup } from '../../../types/typeguards.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { positionMeasuredElement } from '../positionMeasuredElement/positionMeasuredElement.js';
import { shiftElementY } from './shiftElementY.js';

const bounds = { x: 0, y: 0, width: 100, height: 200 };

test('shifts leaf y position', () => {
    const positioned = positionMeasuredElement(
        measureElement(text({ text: 'leaf' }), 100),
        10,
        bounds
    );

    const shifted = shiftElementY(positioned, 5);

    expect(shifted.y).toBe(15);
});

test('shifts group and child y positions', () => {
    const positioned = positionMeasuredElement(
        measureElement(stack({ children: [text({ text: 'a' }), text({ text: 'b' })] }), 100),
        10,
        bounds
    );

    const shifted = shiftElementY(positioned, 5);

    expect(shifted.y).toBe(15);
    expect(isGroup(shifted)).toBe(true);
    if (isGroup(shifted)) {
        expect(shifted.children[0]?.y).toBe(15);
        expect(shifted.children[1]?.y).toBeGreaterThan(15);
    }
});
