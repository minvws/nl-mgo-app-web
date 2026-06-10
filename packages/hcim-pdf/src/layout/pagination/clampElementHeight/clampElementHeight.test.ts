import { expect, test } from 'vitest';
import { stack, text } from '../../../elements/index.js';
import { isGroup, PositionedElement } from '../../../types/index.js';
import { clampElementHeight } from './clampElementHeight.js';

function positionedText(height: number): PositionedElement {
    return {
        ...text({ text: 'hello' }),
        x: 0,
        y: 0,
        width: 100,
        height,
    };
}

test('clamps leaf height to maxHeight', () => {
    const element = positionedText(50);

    const clamped = clampElementHeight(element, 30);

    expect(clamped.height).toBe(30);
});

test('leaves leaf height unchanged when below maxHeight', () => {
    const element = positionedText(20);

    const clamped = clampElementHeight(element, 30);

    expect(clamped.height).toBe(20);
});

test('clamps group height and recurses into children', () => {
    const element: PositionedElement = {
        ...stack({ children: [text({ text: 'a' }), text({ text: 'b' })] }),
        children: [positionedText(40), positionedText(60)],
        x: 0,
        y: 0,
        width: 100,
        height: 200,
    };

    const clamped = clampElementHeight(element, 25);

    expect(clamped.height).toBe(25);
    expect(isGroup(clamped)).toBe(true);
    if (isGroup(clamped)) {
        expect(clamped.children[0]?.height).toBe(25);
        expect(clamped.children[1]?.height).toBe(25);
    }
});
