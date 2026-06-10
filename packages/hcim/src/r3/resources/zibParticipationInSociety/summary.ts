import { common, optional } from '@minvws/mgo-hcim-ui';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibParticipationInSociety } from './zibParticipationInSociety.js';

export const i18n = `r3.zib_participation_in_society`;

export const summary: SummarySchemaFunction<ZibParticipationInSociety> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.string(
                        `${i18n}.component.work_situation.value_string`,
                        resource.component?.workSituation?.valueString
                    ),
                    ui.string(
                        `${i18n}.component.social_network.value_string`,
                        resource.component?.socialNetwork?.valueString
                    ),
                    ui.string(
                        `${i18n}.component.hobby.value_string`,
                        resource.component?.hobby?.valueString
                    ),
                    ...optional(ui.string(`${i18n}.comment`, resource.comment)),
                ],
            },
            {
                id: `summary.group_recorded_by`,
                label: formatMessage(`summary.group_recorded_by`),
                children: [
                    ui.reference(`fhir.x.performer`, resource.performer),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
