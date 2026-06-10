import { common, optional } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibVaccination } from './zibVaccination.js';

export const i18n = 'r3.zib_vaccination';

export const summary: SummarySchemaFunction<ZibVaccination> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(`summary.${i18n}.vaccine_code`, resource.vaccineCode),
                    ui.date(`${i18n}.date`, resource.date),
                    ...optional(ui.annotation(`${i18n}.note.text`, resource.note)),
                ],
            },
            {
                id: `summary.${i18n}.group_performer`,
                label: formatMessage(`summary.group_recorded_by`),
                children: [
                    ...map(
                        resource.practitioner,
                        (x) => ui.reference(`${i18n}.practitioner.actor`, x.actor),
                        true
                    ),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
