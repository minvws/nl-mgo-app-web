import { ContentBounds, MeasuredElement, PositionedElement } from '../../../types/index.js';
import { hasRowLayout, isLeaf } from '../../../types/typeguards.js';
import { getChildBounds } from '../getChildBounds/getChildBounds.js';
import { positionRowChildren } from '../positionRowChildren/positionRowChildren.js';
import { positionStackedChildren } from '../positionStackedChildren/positionStackedChildren.js';

export function positionMeasuredElement(
    measuredElement: MeasuredElement,
    cursorY: number,
    bounds: ContentBounds
): PositionedElement {
    const x = bounds.x + measuredElement.margin.left;
    const y = cursorY + measuredElement.margin.top;

    if (isLeaf(measuredElement)) {
        return {
            ...measuredElement,
            x,
            y,
        };
    }

    const childBounds = getChildBounds(measuredElement, x, y);
    const positionedChildren = hasRowLayout(measuredElement)
        ? positionRowChildren(measuredElement, childBounds)
        : positionStackedChildren(measuredElement, childBounds);

    return {
        ...measuredElement,
        x,
        y,
        children: positionedChildren,
    };
}
