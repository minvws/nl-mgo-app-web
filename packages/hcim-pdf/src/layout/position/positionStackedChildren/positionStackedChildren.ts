import { ContentBounds, MeasuredGroup, PositionedElement } from '../../../types/index.js';
import { positionMeasuredElement } from '../positionMeasuredElement/positionMeasuredElement.js';

export function positionStackedChildren(
    group: MeasuredGroup,
    childBounds: ContentBounds
): PositionedElement[] {
    const positionedChildren: PositionedElement[] = [];
    let childCursorY = childBounds.y;

    for (const measuredChild of group.children) {
        const positionedChild = positionMeasuredElement(measuredChild, childCursorY, childBounds);
        positionedChildren.push(positionedChild);
        childCursorY = positionedChild.y + positionedChild.height + measuredChild.margin.bottom;
    }

    return positionedChildren;
}
