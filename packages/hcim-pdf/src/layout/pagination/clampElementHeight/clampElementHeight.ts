import { isGroup, PositionedElement } from '../../../types/index.js';

export function clampElementHeight(
    element: PositionedElement,
    maxHeight: number
): PositionedElement {
    const clampedElement: PositionedElement = {
        ...element,
        height: Math.min(element.height, maxHeight),
    };

    if (!isGroup(element)) {
        return clampedElement;
    }

    return {
        ...clampedElement,
        children: element.children.map((child) => clampElementHeight(child, maxHeight)),
    };
}
