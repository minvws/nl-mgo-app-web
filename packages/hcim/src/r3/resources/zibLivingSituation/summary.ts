import { common, optional } from '@minvws/mgo-hcim-ui';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibLivingSituation } from './zibLivingSituation.js';

export const i18n = `r3.zib_living_situation`;

export const summary: SummarySchemaFunction<ZibLivingSituation> = (resource, context) => {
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
                    ui.dateTime(`${i18n}.effective_datetime`, resource.effectiveDateTime),
                    ...optional(ui.string(`${i18n}.comment`, resource.comment)),
                ],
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
