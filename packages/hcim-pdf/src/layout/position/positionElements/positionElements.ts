import { ContentBounds, Element, PositionedElement } from '../../../types/index.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { positionMeasuredElement } from '../positionMeasuredElement/positionMeasuredElement.js';

export function positionElements(elements: Element[], bounds: ContentBounds): PositionedElement[] {
    let cursorY = bounds.y;
    const positionedElements: PositionedElement[] = [];
    for (const element of elements) {
        const measuredElement = measureElement(element, bounds.width);
        const positionedElement = positionMeasuredElement(measuredElement, cursorY, bounds);
        positionedElements.push(positionedElement);
        cursorY = positionedElement.y + positionedElement.height + element.margin.bottom;
    }
    return positionedElements;
}
