import type { HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { card, heading, text } from '../../elements/index.js';
import { pxToMm } from '../../transforms/index.js';
import type { Element } from '../../types/index.js';
import { uiSchemaToElements } from './uiSchema.js';

export type SubCategory = {
    readonly heading: string;
    readonly schemas: HealthUiSchema[];
};

function noDataMessageElement(noDataMessage: string): Element {
    return card({
        children: [text({ text: noDataMessage })],
    });
}

export function subCategoryToElements(subCategory: SubCategory, noDataMessage: string): Element[] {
    const hasData = subCategory.schemas.length > 0;
    return [
        heading({ text: subCategory.heading, size: 'md', margin: { bottom: pxToMm(16) } }),
        ...(hasData
            ? subCategory.schemas.map(uiSchemaToElements)
            : [noDataMessageElement(noDataMessage)]),
    ];
}
