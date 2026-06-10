import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { EAfspraakAppointment } from './eAfspraakAppointment.js';
import { i18n } from './summary.js';

export const card: CardDetailsFunction<EAfspraakAppointment> = (resource, context) => {
    const { formatMessage } = context;

    return {
        title: resource.appointmentType?.text ?? formatMessage(i18n),
        description: context.organization?.name,
    };
};
