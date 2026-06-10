import { expect, test } from 'vitest';
import { text } from '../../../elements/index.js';
import { positionElements } from './positionElements.js';

const bounds = { x: 0, y: 0, width: 100, height: 200 };

test('positions elements in document order', () => {
    const positioned = positionElements(
        [text({ text: 'first' }), text({ text: 'second' })],
        bounds
    );

    expect(positioned).toHaveLength(2);
    expect(positioned[1]?.y).toBeGreaterThan(positioned[0]?.y ?? 0);
});
