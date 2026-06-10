import { uniqueId } from 'lodash-es';
import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps, pxToPt } from '../../transforms/index.js';
import { BaseElementProps, BaseSchema, LeafElement } from '../../types/index.js';

type TextStyle = Pick<BaseSchema<'text'>, 'lineHeight' | 'alignment' | 'fontColor' | 'fontSize'> & {
    fontWeight?: 'normal' | 'bold';
};

export interface TextProps extends PartialDeep<BaseElementProps> {
    text: string;
    style?: Partial<TextStyle>;
}

export function text({ text, style, ...rest }: TextProps): LeafElement<'text'> {
    const baseProps = normalizeBaseElementProps(rest);

    const { fontWeight, ...schemaStyle } = style ?? {};
    const fontName = style?.fontWeight === 'bold' ? 'Helvetica-Bold' : 'Helvetica';

    return {
        kind: 'element',
        type: 'text',
        ...baseProps,
        schema: {
            name: uniqueId('text'),
            type: 'text',
            content: text,
            readOnly: true,
            fontName,
            fontSize: pxToPt(10),
            fontColor: '#000000',
            lineHeight: 1.2,
            ...schemaStyle,
        },
    };
}
