import { type CardDetailsFunction } from '../../../resourceTypes.js';

import { ZibProcedure } from './zibProcedure.js';

export const card: CardDetailsFunction<ZibProcedure> = (resource, context) => {
    const { format } = context;

    return {
        title: resource.code?.coding[0]?.display ?? resource.id ?? '',
        description: context.organization?.name,
        detail: format.date(resource.performedPeriod?.start),
    };
};
