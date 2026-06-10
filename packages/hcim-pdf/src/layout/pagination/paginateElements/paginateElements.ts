import {
    ContentBounds,
    Directive,
    Element,
    GroupElement,
    isGroup,
    PositionedElement,
} from '../../../types/index.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';
import { positionMeasuredElement } from '../../position/positionMeasuredElement/positionMeasuredElement.js';
import { clampElementHeight } from '../clampElementHeight/clampElementHeight.js';
import { splitCardIntoFragments } from '../splitCardIntoFragments/splitCardIntoFragments.js';
import { splitElementsByPageBreak } from '../splitElementsByPageBreak/splitElementsByPageBreak.js';

function isSplittableCard(element: Element): element is GroupElement<'card'> {
    return isGroup(element) && element.type === 'card' && element.layout === 'stack';
}

export function paginateElements(
    elements: (Element | Directive)[],
    pageBounds: ContentBounds
): PositionedElement[][] {
    const pages: PositionedElement[][] = [];
    for (const chunk of splitElementsByPageBreak(elements)) {
        const queue = [...chunk];
        let page: PositionedElement[] = [];
        let cursorY = pageBounds.y;

        while (queue.length > 0) {
            const element = queue.shift();

            /* v8 ignore if -- @preserve, actually this can never happen, its more for type safety */
            if (!element) {
                break;
            }

            const measuredElement = measureElement(element, pageBounds.width);
            const remainingHeight = pageBounds.y + pageBounds.height - cursorY;
            const overflowsCurrentPage =
                element.margin.top + measuredElement.height > remainingHeight;

            if (overflowsCurrentPage && isSplittableCard(element)) {
                const fragments = splitCardIntoFragments(element, remainingHeight, pageBounds);
                if (fragments.length > 1) {
                    queue.unshift(...fragments);
                    continue;
                }
            }

            if (overflowsCurrentPage && page.length > 0) {
                pages.push(page);
                page = [];
                cursorY = pageBounds.y;
                queue.unshift(element);
                continue;
            }

            // Elements that exceed the page height can break the pdf generation, so we forcefully clamp the height
            const positionedElement = clampElementHeight(
                positionMeasuredElement(measuredElement, cursorY, pageBounds),
                pageBounds.height
            );
            page.push(positionedElement);
            cursorY = positionedElement.y + positionedElement.height + element.margin.bottom;
        }

        /* v8 ignore else -- @preserve */
        if (page.length > 0) {
            pages.push(page);
        }
    }

    return pages;
}
