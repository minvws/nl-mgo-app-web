import { isImageLeaf, isTextLeaf, LeafElement } from '../../../types/index.js';
import { measureTextHeight } from '../measureTextHeight/measureTextHeight.js';

export function measureLeafHeight(element: LeafElement, width: number): number {
    let height = 0;
    /* v8 ignore else -- @preserve */
    if (isTextLeaf(element)) {
        height += measureTextHeight(element.schema, width);
    } else if (isImageLeaf(element)) {
        height += element.schema.height;
    }
    height += element.padding.top + element.padding.bottom;
    return height;
}
