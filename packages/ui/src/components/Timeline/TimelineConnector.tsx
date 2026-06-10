import { type HTMLAttributes } from 'react';
import { cn } from '../../utils';

export const TimelineConnector = ({ className, ...rest }: HTMLAttributes<HTMLElement>) => (
    <span
        aria-hidden
        className={cn('bg-logo-blue-500/10 dark:bg-logo-blue-300/30 w-[2px]', className)}
        {...rest}
    />
);
