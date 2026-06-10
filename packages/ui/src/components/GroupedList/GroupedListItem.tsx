import { type HTMLAttributes } from 'react';
import { cn } from '../../utils';

export type GroupedListItemProps = HTMLAttributes<HTMLLIElement>;

export const GroupedListItem = ({ className, children, ...rest }: GroupedListItemProps) => {
    return (
        <li
            className={cn(
                'border-t-seperator-secondary border-b last:border-b-0',
                '*:rounded-none first:*:rounded-t-lg last:*:rounded-b-lg',
                className
            )}
            {...rest}
        >
            {children}
        </li>
    );
};
