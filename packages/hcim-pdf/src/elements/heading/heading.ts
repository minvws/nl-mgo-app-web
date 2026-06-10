import { uniqueId } from 'lodash-es';
import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps, pxToPt } from '../../transforms/index.js';
import { BaseElementProps, LeafElement } from '../../types/index.js';

export interface HeadingProps extends PartialDeep<BaseElementProps> {
    text: string;
    size: 'xs' | 'sm' | 'md' | 'lg';
}

const HeadingStyle: Record<HeadingProps['size'], number> = {
    xs: pxToPt(12),
    sm: pxToPt(14),
    md: pxToPt(16),
    lg: pxToPt(24),
};

export function heading({ text, size, ...rest }: HeadingProps): LeafElement<'heading'> {
    const baseProps = normalizeBaseElementProps(rest);

    return {
        kind: 'element',
        type: 'heading',
        ...baseProps,
        schema: {
            name: uniqueId('groupHeading'),
            type: 'text',
            content: text,
            readOnly: true,
            fontName: 'Helvetica-Bold',
            fontSize: HeadingStyle[size],
            lineHeight: 1.2,
        },
    };
}
