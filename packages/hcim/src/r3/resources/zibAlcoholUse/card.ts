import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { type ZibAlcoholUse } from '././zibAlcoholUse.js';
import { i18n } from './summary.js';

export const card: CardDetailsFunction<ZibAlcoholUse> = (resource, context) => {
    const { formatMessage, format } = context;

    return {
        title:
            capitalize(
                resource.valueCodeableConcept?.text ||
                    resource.valueCodeableConcept?.coding?.[0]?.display
            ) || formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.effectivePeriod?.start),
    };
};
