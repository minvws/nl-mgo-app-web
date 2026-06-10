import { pxToMm } from '../../transforms/index.js';
import type { PartialDeep } from 'type-fest';
import type { BaseElementProps, GroupElement } from '../../types/index.js';
import { heading as headingElement } from '../heading/heading.js';
import { row } from '../row/row.js';
import { text } from '../text/text.js';

export interface PageHeaderProps extends PartialDeep<BaseElementProps> {
    heading: string;
    generatedAt: string;
}

export function pageHeader({
    heading,
    generatedAt,
    ...basePropsInput
}: PageHeaderProps): GroupElement<'row'> {
    return row({
        columnWidths: ['fill', pxToMm(180)],
        ...basePropsInput,
        children: [
            headingElement({ text: heading, size: 'lg' }),
            text({
                margin: { left: pxToMm(4) },
                text: generatedAt,
                style: { fontColor: '#5D5D5D' },
            }),
        ],
    });
}
