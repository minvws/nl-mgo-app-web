/* eslint-disable react/no-array-index-key */
import { type HealthUiGroup as HealthUiGroupData } from '@minvws/mgo-hcim-ui';
import { GroupedList, Heading, useUniqueId } from '@minvws/mgo-ui';
import { type HTMLAttributes } from 'react';
import { UiElement } from '../UiElement/UiElement';

export interface HealthUiGroupProps extends HTMLAttributes<HTMLDivElement> {
    readonly group: HealthUiGroupData;
}

export function HealthUiGroup({ group: { label, children }, ...rest }: HealthUiGroupProps) {
    const uiGroupId = useUniqueId('health-ui-group');
    const hasLabel = !!label;
    return (
        <div {...rest}>
            {hasLabel && (
                <Heading
                    id={uiGroupId}
                    as="h2"
                    size="md"
                    className="text-t-cat-rijkslint sm:mb-3 md:mb-6"
                >
                    {label}
                </Heading>
            )}

            <GroupedList aria-labelledby={hasLabel ? uiGroupId : undefined}>
                {children.map((value, index) => (
                    <GroupedList.Item key={`${value.type}-${index}`}>
                        <UiElement element={value} />
                    </GroupedList.Item>
                ))}
            </GroupedList>
        </div>
    );
}
