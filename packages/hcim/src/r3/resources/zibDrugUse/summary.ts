import { common, optional } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { type ZibDrugUse } from './zibDrugUse.js';

export const i18n = `r3.zib_drug_use`;

export const summary: SummarySchemaFunction<ZibDrugUse> = (resource, context) => {
    const { ui, formatMessage } = context;

    const routeOfAdministration = map(
        resource.component?.routeOfAdministration,
        (x) => x.valueCodeableConcept
    );
    const amount = map(resource.component?.amount, (x) => x.valueString);

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(
                        `${i18n}.component.drug_or_medication_type.value_codeable_concept`,
                        resource.component?.drugOrMedicationType?.valueCodeableConcept
                    ),
                    ui.string(`${i18n}.component.amount.value_string`, amount),
                    ...optional(
                        ui.codeableConcept(
                            `${i18n}.component.route_of_administration.value_codeable_concept`,
                            routeOfAdministration
                        )
                    ),
                    ...optional(ui.string(`${i18n}.comment`, resource.comment)),
                ],
            },
            {
                id: `summary.${i18n}.group_period`,
                label: formatMessage(`summary.group_period`),
                children: [...ui.period(`${i18n}.effective_period`, resource.effectivePeriod)],
            },
            {
                id: `summary.${i18n}.group_performer`,
                label: formatMessage(`summary.group_recorded_by`),
                children: [
                    ...map(resource.performer, (x) => ui.reference(`fhir.x.performer`, x), true),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
