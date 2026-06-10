import type { PartialDeep } from 'type-fest';
import { BaseElementProps } from '../../types/index.js';

const zeroSpacing = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
};

export function normalizeBaseElementProps(
    props: PartialDeep<BaseElementProps>,
    defaults: PartialDeep<BaseElementProps> = {}
): BaseElementProps {
    return {
        margin: { ...zeroSpacing, ...defaults.margin, ...props.margin },
        padding: { ...zeroSpacing, ...defaults.padding, ...props.padding },
    };
}
