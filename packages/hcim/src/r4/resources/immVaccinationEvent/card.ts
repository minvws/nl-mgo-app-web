import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { R4ImmVaccinationEvent } from './immVaccinationEvent.js';

import { i18n } from './summary.js';

export const card: CardDetailsFunction<R4ImmVaccinationEvent> = (resource, context) => {
    const { formatMessage, format } = context;

    return {
        title: capitalize(resource.vaccineCode?.coding?.at(0)?.display) || formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.occurrenceDateTime?.value),
    };
};
