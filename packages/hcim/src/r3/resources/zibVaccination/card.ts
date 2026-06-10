import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';
import { ZibVaccination } from './zibVaccination.js';

export const card: CardDetailsFunction<ZibVaccination> = (resource, context) => {
    const { formatMessage, format } = context;

    return {
        title: capitalize(resource.vaccineCode?.coding?.at(0)?.display) || formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.date?.value),
    };
};
