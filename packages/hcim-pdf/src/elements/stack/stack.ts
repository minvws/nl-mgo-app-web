import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps } from '../../transforms/index.js';
import type { BaseElementProps, Element, GroupElement } from '../../types/index.js';

export interface StackProps extends PartialDeep<BaseElementProps> {
    children: Element[];
}

export function stack({ children, ...basePropsInput }: StackProps): GroupElement<'stack'> {
    const baseProps = normalizeBaseElementProps(basePropsInput);

    return {
        kind: 'element',
        type: 'stack',
        layout: 'stack',
        ...baseProps,
        children,
    };
}
