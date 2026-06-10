import { type HTMLAttributes } from 'react';
import { cn } from '../../utils';
import { TimelineConnector } from './TimelineConnector';
import { TimelineHeading } from './TimelineHeading';

export type TimelineItemVariant = 'dated' | 'undated';

export interface TimelineItemInjectedProps {
    readonly showConnector?: boolean;
    readonly hasNextItem?: boolean;
}

export interface TimelineItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'label'> {
    readonly label: string;
    readonly variant?: TimelineItemVariant;
}

export const TimelineItem = ({
    label,
    children,
    className,
    variant = 'dated',
    showConnector = false,
    hasNextItem = false,
    ...rest
}: TimelineItemProps & TimelineItemInjectedProps) => {
    const isDated = variant === 'dated';

    return (
        <li
            className={cn('relative flex flex-col gap-4', hasNextItem && 'pb-8', className)}
            {...rest}
        >
            {isDated && showConnector && (
                <TimelineConnector className="absolute top-3 -bottom-3 left-[7px]" />
            )}
            <TimelineHeading label={label} isDated={isDated} className="pl-6" />
            <div className={cn('flex flex-col gap-4', isDated && 'pl-6')}>{children}</div>
        </li>
    );
};
