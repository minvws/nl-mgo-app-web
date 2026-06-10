import type { HealthUiGroup } from '@minvws/mgo-hcim-ui';
import { isNonNullish } from '@minvws/mgo-utils';
import { card, heading } from '../../elements/index.js';
import { pxToMm } from '../../transforms/index.js';
import type { Element } from '../../types/index.js';
import { uiElementToElements } from '../uiElement/uiElement.js';

export function uiSchemaGroupToElements(group: HealthUiGroup): Element[] {
    let headingElement = group.label
        ? heading({
              margin: { bottom: pxToMm(16) },
              text: group.label,
              size: 'md',
          })
        : undefined;

    return [
        headingElement,
        card({
            margin: { bottom: pxToMm(16) },
            children: group.children.flatMap(uiElementToElements).map((element, index) => {
                const isLast = index === group.children.length - 1;
                return {
                    ...element,
                    margin: { ...element.margin, bottom: isLast ? 0 : pxToMm(8) },
                };
            }),
        }),
    ].filter(isNonNullish);
}
