import { pxToMm } from '../../transforms/index.js';
import { icon, IconProps } from '../icon/icon.js';
import { row } from '../row/row.js';
import { text, TextProps } from '../text/text.js';

export interface IconTextProps extends TextProps {
    iconName: IconProps['iconName'];
}

export function iconText({ iconName, margin, padding, ...rest }: IconTextProps) {
    return row({
        margin,
        padding,
        columnWidths: [pxToMm(11), 'fill'],
        children: [
            icon({ iconName }),
            text({
                margin: { left: pxToMm(4) },
                ...rest,
            }),
        ],
    });
}
