import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';
import { type ZibFunctionalOrMentalStatus } from './zibFunctionalOrMentalStatus.js';

export const card: CardDetailsFunction<ZibFunctionalOrMentalStatus> = (resource, context) => {
    const { formatMessage, format } = context;

    return {
        title:
            capitalize(resource?.code?.text ?? resource?.code?.coding[0]?.display) ||
            formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.effectivePeriod?.start),
    };
};
