import { common, optional } from '@minvws/mgo-hcim-ui';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibFunctionalOrMentalStatus } from './zibFunctionalOrMentalStatus.js';

export const i18n = `r3.zib_functional_or_mental_status`;

export const summary: SummarySchemaFunction<ZibFunctionalOrMentalStatus> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(`summary.${i18n}.code`, resource.code),
                    ui.codeableConcept(
                        `summary.${i18n}.value_codeable_concept`,
                        resource.valueCodeableConcept
                    ),
                    ...optional(ui.reference(`${i18n}.medical_device`, resource.medicalDevice)),
                    ...optional(ui.string(`summary.${i18n}.comment`, resource.comment)),
                ],
            },
            {
                id: `summary.${i18n}.group_period`,
                label: formatMessage(`summary.${i18n}.group_period`),
                children: [...ui.period(`${i18n}.effective_period`, resource.effectivePeriod)],
            },
            {
                id: `summary.${i18n}.group_prescriber`,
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
