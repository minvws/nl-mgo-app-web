import { expect, test } from 'vitest';
import { row, stack, text } from '../../../elements/index.js';
import { isGroup } from '../../../types/typeguards.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { positionMeasuredElement } from './positionMeasuredElement.js';

const bounds = { x: 10, y: 20, width: 100, height: 200 };

test('positions leaf at cursor with bounds offset', () => {
    const measured = measureElement(text({ text: 'leaf' }), bounds.width);

    const positioned = positionMeasuredElement(measured, 30, bounds);

    expect(positioned.x).toBe(10);
    expect(positioned.y).toBe(30);
});

test('positions stack children vertically', () => {
    const measured = measureElement(
        stack({ children: [text({ text: 'a' }), text({ text: 'b' })] }),
        bounds.width
    );

    const positioned = positionMeasuredElement(measured, 30, bounds);

    expect(isGroup(positioned)).toBe(true);
    if (isGroup(positioned)) {
        expect(positioned.children[0]?.y).toBe(30);
        expect(positioned.children[1]?.y).toBeGreaterThan(positioned.children[0]?.y ?? 0);
    }
});

test('positions row children horizontally', () => {
    const measured = measureElement(
        row({ children: [text({ text: 'a' }), text({ text: 'b' })] }),
        bounds.width
    );

    const positioned = positionMeasuredElement(measured, 30, bounds);

    expect(isGroup(positioned)).toBe(true);
    if (isGroup(positioned)) {
        expect(positioned.children[0]?.x).toBe(10);
        expect(positioned.children[1]?.x).toBeGreaterThan(positioned.children[0]?.x ?? 0);
    }
});
