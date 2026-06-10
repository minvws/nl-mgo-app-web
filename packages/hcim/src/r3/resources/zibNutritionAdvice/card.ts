import { capitalize } from 'lodash-es';
import { CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';
import { ZibNutritionAdvice } from './zibNutritionAdvice.js';

export const card: CardDetailsFunction<ZibNutritionAdvice> = (resource, context) => {
    const { formatMessage, format } = context;

    const dietType = resource.oralDiet?.type?.[0];

    return {
        title: capitalize(dietType?.text || dietType?.coding?.[0]?.display) || formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.dateTime?.value),
    };
};
