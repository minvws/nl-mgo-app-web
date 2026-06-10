import { uniqueId } from 'lodash-es';
import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps, pxToMm } from '../../transforms/index.js';
import { BaseElementProps, Element, GroupElement } from '../../types/index.js';

export interface CardProps extends PartialDeep<BaseElementProps> {
    children: Element[];
}

export function card(props: CardProps): GroupElement<'card'> {
    const baseProps = normalizeBaseElementProps(props, {
        padding: {
            top: pxToMm(12),
            bottom: pxToMm(12),
            left: pxToMm(12),
            right: pxToMm(12),
        },
    });

    return {
        kind: 'element',
        type: 'card',
        layout: 'stack',
        ...baseProps,
        children: props.children,
        backgroundSchema: {
            name: uniqueId('card'),
            type: 'rectangle',
            borderWidth: pxToMm(1),
            borderColor: '#E7E7E7',
        },
    };
}
