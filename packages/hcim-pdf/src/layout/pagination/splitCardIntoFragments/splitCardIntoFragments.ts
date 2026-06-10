import { card } from '../../../elements/index.js';
import { ContentBounds, Element, GroupElement } from '../../../types/index.js';
import { measureElement } from '../../measure/measureElement/measureElement.js';

function createCardFragment(
    cardElement: GroupElement<'card'>,
    startIndex: number,
    endIndex: number
): Element {
    const children = cardElement.children.slice(startIndex, endIndex);
    const normalizedChildren = children.map((child, index) => ({
        ...child,
        margin: {
            ...child.margin,
            ...(index === 0 ? { top: 0 } : {}),
            ...(index === children.length - 1 ? { bottom: 0 } : {}),
        },
    }));

    return card({
        margin: cardElement.margin,
        padding: cardElement.padding,
        children: normalizedChildren,
    });
}

export function splitCardIntoFragments(
    cardElement: GroupElement<'card'>,
    firstFragmentHeight: number,
    pageBounds: ContentBounds
): Element[] {
    const fragments: Element[] = [];
    let startIndex = 0;
    let currentEndIndex = 0;
    let targetHeight = firstFragmentHeight > 0 ? firstFragmentHeight : pageBounds.height;

    while (startIndex < cardElement.children.length) {
        const candidateEndIndex = currentEndIndex + 1;
        const isFirstChildCandidate = currentEndIndex === startIndex;
        const candidateFragment = createCardFragment(cardElement, startIndex, candidateEndIndex);
        const candidateHeight =
            measureElement(candidateFragment, pageBounds.width).height +
            candidateFragment.margin.top;

        if (candidateHeight <= targetHeight) {
            currentEndIndex = candidateEndIndex;
            if (currentEndIndex < cardElement.children.length) {
                continue;
            }
        } else if (isFirstChildCandidate) {
            if (targetHeight < pageBounds.height && fragments.length === 0) {
                targetHeight = pageBounds.height;
                continue;
            }

            // Ensure progress even if a single child exceeds page height.
            currentEndIndex = startIndex + 1;
        }

        fragments.push(createCardFragment(cardElement, startIndex, currentEndIndex));
        startIndex = currentEndIndex;
        targetHeight = pageBounds.height;
    }

    return fragments.length > 1 ? fragments : [cardElement];
}
