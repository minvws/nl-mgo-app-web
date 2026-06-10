import { ContentBounds, MeasuredGroup } from '../../../types/index.js';

export function getChildBounds(element: MeasuredGroup, x: number, y: number): ContentBounds {
    return {
        x: x + element.padding.left,
        y: y + element.padding.top,
        width: element.width - element.padding.left - element.padding.right,
        height: element.height,
    };
}
