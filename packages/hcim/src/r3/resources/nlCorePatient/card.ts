import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { NlCorePatient } from './nlCorePatient.js';

export const card: CardDetailsFunction<NlCorePatient> = (resource, context) => {
    const patientName = resource.name?.[0];
    const { formatMessage } = context;

    return {
        title: patientName?.text?.value || formatMessage('fhir.unknown'),
        description: context.organization?.name,
    };
};
