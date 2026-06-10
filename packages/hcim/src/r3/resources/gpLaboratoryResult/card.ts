import { capitalize } from 'lodash-es';
import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { type GpLaboratoryResult } from './gpLaboratoryResult.js';
import { i18n } from './summary.js';

/**
 * @see: https://simplifier.net/packages/nictiz.fhir.nl.stu3.zib2017/2.2.18/files/2316997
 */
export const card: CardDetailsFunction<GpLaboratoryResult> = (resource, context) => {
    const { formatMessage } = context;
    return {
        title: capitalize(resource.context?.display) || formatMessage(i18n),
        description: context.organization?.name,
    };
};
