import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';
import { type ZibVaccinationRecommendation } from './zibVaccinationRecommendation.js';

export const card: CardDetailsFunction<ZibVaccinationRecommendation> = (resource, context) => {
    const { formatMessage, format } = context;
    const firstRecommendation = resource.recommendation?.[0];

    return {
        title:
            capitalize(
                firstRecommendation?.vaccineCode?.text ??
                    firstRecommendation?.vaccineCode?.coding[0]?.display
            ) || formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(firstRecommendation?.date?.value),
    };
};
