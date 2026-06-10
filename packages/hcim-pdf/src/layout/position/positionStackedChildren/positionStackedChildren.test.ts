import { expect, test } from 'vitest';
import { stack, text } from '../../../elements/index.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { getChildBounds } from '../getChildBounds/getChildBounds.js';
import { positionStackedChildren } from './positionStackedChildren.js';

test('positions stacked children with increasing y', () => {
    const measured = measureElement(
        stack({ children: [text({ text: 'a' }), text({ text: 'b' })] }),
        100
    );
    const childBounds = getChildBounds(measured, 0, 10);

    const positionedChildren = positionStackedChildren(measured, childBounds);

    expect(positionedChildren).toHaveLength(2);
    expect(positionedChildren[1]?.y).toBeGreaterThan(positionedChildren[0]?.y ?? 0);
});
