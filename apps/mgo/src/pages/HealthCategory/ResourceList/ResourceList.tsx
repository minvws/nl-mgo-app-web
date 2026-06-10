import { useHcim } from '$/hooks';
import { RouterLink } from '$/routing';
import { type Resource } from '$/store';
import { CardButton, cn, Stack } from '@minvws/mgo-ui';
import { type HTMLAttributes } from 'react';

export interface ResourceListProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    readonly resources: readonly Resource[];
}

export function ResourceList({ resources, className, ...rest }: ResourceListProps) {
    const { getCard } = useHcim();

    return (
        <Stack as="ul" className={cn('gap-2', className)} {...rest}>
            {resources.map((resource) => {
                const { id, slug } = resource;
                const cardDetails = getCard(resource);
                return (
                    <li key={id}>
                        <CardButton
                            title={cardDetails.title}
                            description={cardDetails.description}
                            descriptionIcon={cardDetails.descriptionIcon}
                            detail={cardDetails.detail}
                            asChild
                        >
                            <RouterLink to={`./${slug}`} />
                        </CardButton>
                    </li>
                );
            })}
        </Stack>
    );
}
