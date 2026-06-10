import { type HTMLAttributes } from 'react';
import { cn } from '../../utils';

export interface TimelineHeadingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'label'> {
    readonly label: string;
    readonly isDated?: boolean;
}

export const TimelineHeading = ({
    label,
    isDated = true,
    className,
    ...rest
}: TimelineHeadingProps) => (
    <div className={cn('relative pl-4', className)} {...rest}>
        <span
            aria-hidden
            className={cn(
                'bg-t-symbol-secondary absolute top-1 left-0 block size-4 rounded-full',
                isDated && 'bg-t-cat-rijkslint'
            )}
        />
        <h3
            className={cn(
                'text-t-label-secondary text-lg leading-6 font-bold',
                isDated && 'text-t-cat-rijkslint'
            )}
        >
            {label}
        </h3>
    </div>
);
