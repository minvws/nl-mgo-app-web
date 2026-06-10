import { expect, test } from 'vitest';
import { image, row } from '../../../elements/index.js';

const dataUrl =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMBAJ+9s4kAAAAASUVORK5CYII=';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { getChildBounds } from '../getChildBounds/getChildBounds.js';
import { positionRowChildren } from './positionRowChildren.js';

test('positions row children with increasing x', () => {
    const measured = measureElement(
        row({
            children: [
                image({ dataUrl, width: 10, height: 10 }),
                image({ dataUrl, width: 10, height: 10 }),
            ],
        }),
        100
    );
    const childBounds = getChildBounds(measured, 0, 10);

    const positionedChildren = positionRowChildren(measured, childBounds);

    expect(positionedChildren).toHaveLength(2);
    expect(positionedChildren[1]?.x).toBeGreaterThan(positionedChildren[0]?.x ?? 0);
});

test('aligns row children to bottom when configured', () => {
    const measured = {
        ...measureElement(
            row({
                children: [
                    image({ dataUrl, width: 10, height: 10 }),
                    image({ dataUrl, width: 10, height: 40 }),
                ],
            }),
            100
        ),
        alignItems: 'bottom' as const,
    };
    const childBounds = getChildBounds(measured, 0, 10);

    const positionedChildren = positionRowChildren(measured, childBounds);

    expect(positionedChildren[0]?.y).toBeGreaterThan(positionedChildren[1]?.y ?? 0);
});
