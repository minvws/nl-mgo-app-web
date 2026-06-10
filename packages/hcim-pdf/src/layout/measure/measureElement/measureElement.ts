import {
    Element,
    GroupElement,
    isImageLeaf,
    isLeaf,
    LeafElement,
    MeasuredElement,
    MeasuredGroup,
    MeasuredLeaf,
} from '../../../types/index.js';
import { hasRowLayout } from '../../../types/typeguards.js';
import { getRowChildWidths } from '../../position/getRowChildWidths/getRowChildWidths.js';
import { measureGroupHeight } from '../measureGroupHeight/measureGroupHeight.js';
import { measureLeafHeight } from '../measureLeafHeight/measureLeafHeight.js';

export function measureElement(element: LeafElement, availableWidth: number): MeasuredLeaf;
export function measureElement<T extends string>(
    element: GroupElement<T>,
    availableWidth: number
): MeasuredGroup<T>;
export function measureElement(element: Element, availableWidth: number): MeasuredElement;
export function measureElement(element: Element, availableWidth: number): MeasuredElement {
    const availableContentWidth = availableWidth - element.margin.left - element.margin.right;

    if (isLeaf(element)) {
        const width = isImageLeaf(element) ? element.schema.width : availableContentWidth;
        return {
            ...element,
            width,
            height: measureLeafHeight(element, width),
        };
    }

    const width = availableContentWidth;

    const contentWidth = width - element.padding.left - element.padding.right;
    const rowChildWidths = hasRowLayout(element)
        ? getRowChildWidths(contentWidth, element.children.length, element.columnWidths)
        : [];
    const measuredChildren = element.children.map((child, index) => {
        const childAvailableWidth = hasRowLayout(element) ? rowChildWidths[index] : contentWidth;
        return measureElement(child, childAvailableWidth);
    });

    return {
        ...element,
        width,
        height: measureGroupHeight(element, measuredChildren),
        children: measuredChildren,
    };
}
