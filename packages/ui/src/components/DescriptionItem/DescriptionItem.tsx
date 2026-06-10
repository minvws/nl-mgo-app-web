import { type HTMLAttributes } from 'react';
import { cn } from '../../utils';
import { Text } from '../Text/Text';

export type DescriptionItemProps = HTMLAttributes<HTMLElement> & {
    readonly term?: React.ReactNode;
    readonly details: React.ReactNode;
};

export const DescriptionItem = ({ term, details, className }: DescriptionItemProps) => {
    return (
        <div className={cn('flex items-center', className)}>
            <div className="w-full">
                {term ? (
                    <>
                        <Text
                            as="span"
                            size="sm"
                            className="text-t-label-secondary mb-1 block"
                            data-testid="description-term"
                        >
                            {term}
                            <span className="sr-only">:</span>
                        </Text>
                        <Text as="span" data-testid="description-details">
                            {details}
                        </Text>
                    </>
                ) : (
                    <Text className="grow" data-testid="description-details">
                        {details}
                    </Text>
                )}
            </div>
        </div>
    );
};
