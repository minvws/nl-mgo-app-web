import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { ZibFamilySituation } from './zibFamilySituation.js';

export const card: CardDetailsFunction<ZibFamilySituation> = (resource, context) => {
    return {
        title:
            resource.component?.familyComposition?.valueCodeableConcept?.coding?.[0]?.display ||
            resource.id ||
            '',
        description: context.organization?.name,
    };
};
