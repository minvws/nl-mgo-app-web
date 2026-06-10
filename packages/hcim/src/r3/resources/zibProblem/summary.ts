import { common, optional } from '@minvws/mgo-hcim-ui';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { type ZibProblem } from './zibProblem.js';

export const i18n = 'r3.zib_problem';

export const summary: SummarySchemaFunction<ZibProblem> = (resource, context) => {
    const { ui, formatMessage } = context;

    const label = resource.code?.coding.map((x) => x.display).join(', ') ?? formatMessage(i18n);
    return {
        id: label,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(`${i18n}.code`, resource.code),
                    ui.codeableConcept(`${i18n}.body_site`, resource.bodySite),
                    ui.codeableConcept(
                        `${i18n}.clinical_status`,
                        resource.clinicalStatus.problemStatusCodelist
                    ),
                    ...optional(ui.annotation(`${i18n}.note`, resource.note)),
                ],
            },
            {
                id: `summary.${i18n}.group_period_of_time`,
                label: formatMessage(`summary.group_period`),
                children: [
                    ui.dateTime(`${i18n}.onset_date_time`, resource.onsetDateTime),
                    ui.dateTime(`${i18n}.abatement_date_time`, resource.abatementDateTime),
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
