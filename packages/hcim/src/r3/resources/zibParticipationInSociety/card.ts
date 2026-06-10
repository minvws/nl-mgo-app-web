import { CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';
import { ZibParticipationInSociety } from './zibParticipationInSociety.js';

export const card: CardDetailsFunction<ZibParticipationInSociety> = (_resource, context) => {
    const { formatMessage } = context;

    return {
        title: formatMessage(i18n),
        description: context.organization?.name,
    };
};
