import { common } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibProcedure } from './zibProcedure.js';

export const i18n = 'r3.zib_procedure';

export const summary: SummarySchemaFunction<ZibProcedure> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(`${i18n}.code`, resource.code),
                    ui.reference(`${i18n}.reason_reference`, resource.reasonReference),
                    ui.reference(`${i18n}.location`, resource.location),
                    ...map(
                        resource.focalDevice,
                        (focalDevice) =>
                            ui.reference(
                                `${i18n}.focal_device.manipulated`,
                                focalDevice.manipulated
                            ),
                        true
                    ),
                    ui.reference(`${i18n}.report`, resource.report),
                    ...map(
                        resource.performer,
                        (performer) => ui.reference(`${i18n}.performer.actor`, performer.actor),
                        true
                    ),
                    ui.reference(`${i18n}.based_on`, resource.basedOn),
                    ...ui.period(`${i18n}.performed_period`, resource.performedPeriod),
                ],
            },
            {
                id: `summary.group_recorded_by`,
                label: formatMessage(`summary.group_recorded_by`),
                children: [common.organization(context, context.organization)],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
