import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { ZibAllergyIntolerance } from './zibAllergyIntolerance.js';

export const card: CardDetailsFunction<ZibAllergyIntolerance> = (resource, context) => {
    const { format } = context;

    return {
        title: resource.code?.coding[0]?.display ?? resource.id ?? '',
        description: context.organization?.name,
        detail: format.date(resource.onsetDateTime?.value),
    };
};
