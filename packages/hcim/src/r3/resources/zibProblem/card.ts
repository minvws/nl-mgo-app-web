import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { i18n } from './summary.js';

import { ZibProblem } from './zibProblem.js';

export const card: CardDetailsFunction<ZibProblem> = (resource, context) => {
    const { formatMessage } = context;

    return {
        title: resource.code?.coding.map((x) => x.display).join(', ') ?? formatMessage(i18n),
        description: context.organization?.name,
    };
};
