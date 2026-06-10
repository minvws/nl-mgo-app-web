import {
    Children,
    cloneElement,
    isValidElement,
    type HTMLAttributes,
    type ReactElement,
    type ReactNode,
} from 'react';
import { cn } from '../../utils';
import {
    TimelineItem,
    type TimelineItemInjectedProps,
    type TimelineItemProps,
    type TimelineItemVariant,
} from './TimelineItem';

export type TimelineProps = HTMLAttributes<HTMLOListElement>;

type TimelineItemElement = ReactElement<TimelineItemProps & TimelineItemInjectedProps>;

const isTimelineItem = (child: ReactNode): child is TimelineItemElement =>
    isValidElement<TimelineItemProps & TimelineItemInjectedProps>(child) &&
    child.type === TimelineItem;

const getTimelineItemVariant = (item: TimelineItemElement): TimelineItemVariant =>
    item.props.variant ?? 'dated';

export const Timeline = ({ className, children, ...rest }: TimelineProps) => {
    const childArray = Children.toArray(children);
    const timelineItems = childArray.map((child) => {
        if (!isTimelineItem(child)) {
            throw new Error('Timeline only accepts Timeline.Item as children.');
        }
        return child;
    });

    const timelineItemsWithInjectedProps = timelineItems.map((item, index) => {
        const nextItem = timelineItems[index + 1];
        const hasNextItem = !!nextItem;

        const showConnector =
            hasNextItem &&
            getTimelineItemVariant(item) === 'dated' &&
            getTimelineItemVariant(nextItem) === 'dated';

        const injectedProps: TimelineItemInjectedProps = {
            hasNextItem,
            showConnector,
        };

        return cloneElement(item, injectedProps);
    });

    return (
        <ol className={cn('flex flex-col', className)} {...rest}>
            {timelineItemsWithInjectedProps}
        </ol>
    );
};

Timeline.Item = TimelineItem;
