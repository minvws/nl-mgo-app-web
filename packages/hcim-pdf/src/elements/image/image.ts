import { uniqueId } from 'lodash-es';
import type { PartialDeep } from 'type-fest';
import { normalizeBaseElementProps } from '../../transforms/index.js';
import { BaseElementProps, LeafElement } from '../../types/index.js';

export interface ImageProps extends PartialDeep<BaseElementProps> {
    dataUrl: string;
    width: number;
    height: number;
}

export function image({
    dataUrl,
    width,
    height,
    ...rest
}: ImageProps): LeafElement<'image', 'image'> {
    const baseProps = normalizeBaseElementProps(rest);

    return {
        kind: 'element',
        type: 'image',
        ...baseProps,
        schema: {
            name: uniqueId('image'),
            type: 'image',
            src: dataUrl,
            content: dataUrl,
            readOnly: true,
            width,
            height,
        },
    };
}
