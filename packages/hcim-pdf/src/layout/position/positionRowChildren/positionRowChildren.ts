import { ContentBounds, MeasuredGroup, PositionedElement } from '../../../types/index.js';
import { getRowChildWidths } from '../getRowChildWidths/getRowChildWidths.js';
import { positionMeasuredElement } from '../positionMeasuredElement/positionMeasuredElement.js';

export function positionRowChildren(
    group: MeasuredGroup,
    childBounds: ContentBounds
): PositionedElement[] {
    const childWidths = getRowChildWidths(
        childBounds.width,
        group.children.length,
        group.columnWidths
    );
    let childCursorX = childBounds.x;
    const alignToBottom = group.alignItems === 'bottom';

    return group.children.map((measuredChild, index) => {
        const childWidth = childWidths[index];
        const childCursorY = alignToBottom
            ? childBounds.y + (group.height - measuredChild.height)
            : childBounds.y;
        const rowChildBounds: ContentBounds = {
            ...childBounds,
            x: childCursorX,
            width: childWidth,
        };
        const positionedChild = positionMeasuredElement(
            measuredChild,
            childCursorY,
            rowChildBounds
        );
        childCursorX += childWidth;
        return positionedChild;
    });
}
