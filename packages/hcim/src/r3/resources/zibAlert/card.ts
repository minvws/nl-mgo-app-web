import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { ZibAlert } from './zibAlert.js';

export const card: CardDetailsFunction<ZibAlert> = (resource, context) => {
    const { format } = context;

    return {
        title: resource.code?.coding?.[0]?.display || resource.id || '',
        description: context.organization?.name,
        detail: format.date(resource.period?.start),
    };
};
