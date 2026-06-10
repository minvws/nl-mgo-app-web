import { GroupElement, MeasuredElement } from '../../../types/index.js';
import { hasRowLayout } from '../../../types/typeguards.js';

function getMeasuredChildTotalHeight(
    measuredChild: Pick<MeasuredElement, 'margin' | 'height'>
): number {
    return measuredChild.margin.top + measuredChild.height + measuredChild.margin.bottom;
}

function getTallestChildHeight(
    measuredChildren: Pick<MeasuredElement, 'margin' | 'height'>[]
): number {
    let tallestChildHeight = 0;

    for (const measuredChild of measuredChildren) {
        const childHeight = getMeasuredChildTotalHeight(measuredChild);
        tallestChildHeight = Math.max(tallestChildHeight, childHeight);
    }

    return tallestChildHeight;
}

function getTotalChildrenHeight(
    measuredChildren: Pick<MeasuredElement, 'margin' | 'height'>[]
): number {
    let totalChildrenHeight = 0;

    for (const measuredChild of measuredChildren) {
        totalChildrenHeight += getMeasuredChildTotalHeight(measuredChild);
    }

    return totalChildrenHeight;
}

export function measureGroupHeight(
    element: GroupElement,
    measuredChildren: Pick<MeasuredElement, 'margin' | 'height'>[]
): number {
    const childrenHeight = hasRowLayout(element)
        ? getTallestChildHeight(measuredChildren)
        : getTotalChildrenHeight(measuredChildren);

    return element.padding.top + childrenHeight + element.padding.bottom;
}
