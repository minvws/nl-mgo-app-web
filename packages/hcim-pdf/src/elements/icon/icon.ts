import type { PartialDeep } from 'type-fest';
import { pxToMm } from '../../transforms/index.js';
import type { BaseElementProps, LeafElement } from '../../types/index.js';
import { image } from '../image/image.js';
import type { IconName } from './icons.js';
import { icons } from './icons.js';

export interface IconProps extends PartialDeep<BaseElementProps> {
    iconName: IconName;
}

export function icon({ iconName, ...rest }: IconProps): LeafElement<'image', 'image'> {
    return image({
        dataUrl: icons[iconName],
        width: pxToMm(11),
        height: pxToMm(11),
        ...rest,
    });
}
