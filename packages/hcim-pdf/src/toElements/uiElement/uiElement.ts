import type { UiElement } from '@minvws/mgo-hcim-ui';
import { iconText, row, text } from '../../elements/index.js';
import { pxToMm } from '../../transforms/index.js';
import type { Element } from '../../types/index.js';
import { getElementValue } from './getElementValue/getElementValue.js';

const ROW_SPACING = pxToMm(8);

export function uiElementToElements(uiElement: UiElement): Element[] {
    const { label, value } = getElementValue(uiElement);

    let labelElement: Element = text({
        margin: { right: ROW_SPACING / 2 },
        text: label,
        style: {
            fontColor: '#5D5D5D',
        },
    });

    if (uiElement.type === 'DOWNLOAD_BINARY' || uiElement.type === 'DOWNLOAD_LINK') {
        labelElement = iconText({
            text: label,
            margin: { right: ROW_SPACING / 2 },
            iconName: 'attachment',
            style: {
                fontColor: '#154273',
            },
        });
    }

    return [
        row({
            children: [
                labelElement,
                text({ margin: { left: ROW_SPACING / 2 }, text: value ?? '' }),
            ],
        }),
    ];
}
