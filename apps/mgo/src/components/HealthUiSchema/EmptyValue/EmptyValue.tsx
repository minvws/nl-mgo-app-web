import { type EmptyValue as EmptyValueData } from '@minvws/mgo-hcim-ui';
import { DescriptionCard } from '@minvws/mgo-ui';

export interface EmptyValueDisplayProps {
    readonly value: EmptyValueData;
}

export function EmptyValue({ value }: EmptyValueDisplayProps) {
    return (
        <DescriptionCard
            term={value.label}
            details={<span className="text-t-label-secondary">{value?.display}</span>}
        />
    );
}
