import type { HealthUiGroup } from '@minvws/mgo-hcim-ui';
import { isNonNullish } from '@minvws/mgo-utils';
import { heading, stack } from '../../elements/index.js';
import { pxToMm } from '../../transforms/index.js';
import type { Element } from '../../types/index.js';
import { uiElementToElements } from '../uiElement/uiElement.js';

export function uiSchemaGroupToElements(uiSchemaGroup: HealthUiGroup): Element {
    const hasLabel = isNonNullish(uiSchemaGroup.label);

    return stack({
        margin: { top: hasLabel ? pxToMm(16) : 0 },
        children: [
            hasLabel
                ? heading({
                      text: uiSchemaGroup.label!,
                      size: 'xs',
                      margin: { bottom: pxToMm(8) },
                  })
                : undefined,
            ...uiSchemaGroup.children.flatMap(uiElementToElements).map((element, index) => {
                const isLast = index === uiSchemaGroup.children.length - 1;
                return {
                    ...element,
                    margin: { ...element.margin, bottom: isLast ? 0 : pxToMm(8) },
                };
            }),
        ].filter(isNonNullish),
    });
}
