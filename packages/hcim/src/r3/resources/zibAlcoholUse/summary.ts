import { common, optional } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibAlcoholUse } from './zibAlcoholUse.js';

export const i18n = `r3.zib_alcohol_use`;

export const summary: SummarySchemaFunction<ZibAlcoholUse> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(
                        `${i18n}.value_codeable_concept`,
                        resource.valueCodeableConcept
                    ),
                    ui.quantity(
                        `${i18n}.component.amount.value_quantity`,
                        resource.component?.amount?.valueQuantity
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
