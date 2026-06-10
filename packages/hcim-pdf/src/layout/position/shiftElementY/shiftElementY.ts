import { isLeaf, PositionedElement } from '../../../types/index.js';

export function shiftElementY<T extends PositionedElement>(element: T, deltaY: number): T {
    if (isLeaf(element)) {
        return {
            ...element,
            y: element.y + deltaY,
        };
    }

    return {
        ...element,
        y: element.y + deltaY,
        children: element.children.map((child) => shiftElementY(child, deltaY)),
    };
}
