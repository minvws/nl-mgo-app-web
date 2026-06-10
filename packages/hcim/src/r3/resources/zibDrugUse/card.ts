import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { type ZibDrugUse } from '././zibDrugUse.js';
import { i18n } from './summary.js';

export const card: CardDetailsFunction<ZibDrugUse> = (resource, context) => {
    const { formatMessage, format } = context;

    const drugOrMedication = resource.component?.drugOrMedicationType?.valueCodeableConcept;

    return {
        title:
            capitalize(drugOrMedication?.text ?? drugOrMedication?.coding?.[0]?.display) ||
            formatMessage(i18n),
        description: context.organization?.name,
        detail: format.date(resource.effectivePeriod?.start),
    };
};
