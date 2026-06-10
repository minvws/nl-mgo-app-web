import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';
import { type ZibLivingSituation } from './zibLivingSituation.js';

export const card: CardDetailsFunction<ZibLivingSituation> = (resource, context) => {
    const { formatMessage, format } = context;

    return {
        title:
            capitalize(resource?.valueCodeableConcept?.coding[0]?.display) || formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.effectiveDateTime?.value),
    };
};
