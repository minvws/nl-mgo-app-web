import {
    Directive,
    Element,
    GroupElement,
    LeafElement,
    MeasuredElement,
    MeasuredGroup,
    MeasuredLeaf,
    PageBreakDirective,
    PositionedElement,
    PositionedGroup,
    PositionedLeaf,
} from './elements.js';

export function isGroup(element: Element): element is GroupElement;
export function isGroup(element: MeasuredElement): element is MeasuredGroup;
export function isGroup(element: PositionedElement): element is PositionedGroup;
export function isGroup(
    element: Element | MeasuredElement | PositionedElement
): element is GroupElement | MeasuredGroup | PositionedGroup {
    return element.kind === 'element' && Object.hasOwn(element, 'children');
}

export function isLeaf(element: Element): element is LeafElement;
export function isLeaf(element: MeasuredElement): element is MeasuredLeaf;
export function isLeaf(element: PositionedElement): element is PositionedLeaf;
export function isLeaf(
    element: Element | MeasuredElement | PositionedElement
): element is LeafElement | MeasuredLeaf | PositionedLeaf {
    return !isGroup(element);
}

export function isTextLeaf(element: Element): element is LeafElement<string, 'text'> {
    return isLeaf(element) && element.schema.type === 'text';
}

export function isImageLeaf(element: Element): element is LeafElement<string, 'image'> {
    return isLeaf(element) && element.schema.type === 'image';
}

export function hasRowLayout(element: GroupElement): boolean {
    return isGroup(element) && element.layout === 'row';
}

export function isPageBreakDirective(element: Directive): element is PageBreakDirective;
export function isPageBreakDirective(element: Element | Directive): element is PageBreakDirective;
export function isPageBreakDirective(element: Element | Directive): element is PageBreakDirective {
    return element.kind === 'directive' && element.type === 'page-break';
}
