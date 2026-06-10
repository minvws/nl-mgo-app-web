import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps } from '../../transforms/index.js';
import type {
    BaseElementProps,
    Element,
    GroupColumnWidth,
    GroupElement,
} from '../../types/index.js';

export interface RowProps extends PartialDeep<BaseElementProps> {
    children: Element[];
    columnWidths?: GroupColumnWidth[];
}

export function row({ children, columnWidths, ...basePropsInput }: RowProps): GroupElement<'row'> {
    const baseProps = normalizeBaseElementProps(basePropsInput);

    return {
        kind: 'element',
        type: 'row',
        layout: 'row',
        columnWidths,
        ...baseProps,
        children,
    };
}
