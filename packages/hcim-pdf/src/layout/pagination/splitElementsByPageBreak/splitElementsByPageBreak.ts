import { Directive, Element, isPageBreakDirective } from '../../../types/index.js';

export function splitElementsByPageBreak(elements: (Element | Directive)[]): Element[][] {
    const chunks: Element[][] = [[]];

    for (const element of elements) {
        if (isPageBreakDirective(element)) {
            if (chunks[chunks.length - 1].length > 0) {
                chunks.push([]);
            }
            continue;
        }

        chunks[chunks.length - 1].push(element);
    }

    return chunks.filter((chunk) => chunk.length > 0);
}
