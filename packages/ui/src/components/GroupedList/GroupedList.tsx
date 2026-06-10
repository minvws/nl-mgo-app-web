import { type HTMLAttributes, type ReactElement } from 'react';
import { type CompositionProps, useComposition } from '../../hooks';
import { cn } from '../../utils';
import { GroupedListItem } from './GroupedListItem';

export type GroupedListProps = HTMLAttributes<HTMLElement> &
    CompositionProps & {
        readonly children?: ReactElement | ReactElement[];
    };

export const GroupedList = ({ className, asChild, children, ...rest }: GroupedListProps) => {
    const { Comp } = useComposition({ asChild, tag: 'ul' });

    return (
        <Comp className={cn('flex flex-col gap-0', className)} {...rest}>
            {children}
        </Comp>
    );
};

GroupedList.Item = GroupedListItem;
