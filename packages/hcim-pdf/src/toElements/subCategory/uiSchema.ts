import type { HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { card, heading } from '../../elements/index.js';
import { pxToMm } from '../../transforms/index.js';
import { isGroup, type Element } from '../../types/index.js';
import { uiSchemaGroupToElements } from './uiSchemaGroup.js';

export function uiSchemaToElements(uiSchema: HealthUiSchema): Element {
    const headingElement = heading({
        text: uiSchema.label,
        size: 'sm',
        margin: { bottom: pxToMm(12) },
    });
    const uiSchemaCard = card({
        margin: { bottom: pxToMm(16) },
        children: [
            ...uiSchema.children
                .filter((group) => !group.excludeFromPrint)
                .map(uiSchemaGroupToElements),
        ],
    });

    // Group the heading element with the first group of the card
    // This ensures that the heading won't be split across pages during pagination
    if (uiSchemaCard.children.length && isGroup(uiSchemaCard.children[0])) {
        const firstGroup = uiSchemaCard.children[0];
        firstGroup.children = [headingElement, ...firstGroup.children];
    } else {
        uiSchemaCard.children = [headingElement];
    }

    return uiSchemaCard;
}
