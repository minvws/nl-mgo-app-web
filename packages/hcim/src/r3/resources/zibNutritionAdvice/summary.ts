import { common, optional } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibNutritionAdvice } from './zibNutritionAdvice.js';

export const i18n = `r3.zib_nutrition_advice`;

export const summary: SummarySchemaFunction<ZibNutritionAdvice> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.string(
                        `${i18n}.oral_diet.type`,
                        map(resource.oralDiet.type, (type) => type.text)
                    ),
                    ui.string(
                        `${i18n}.oral_diet.fluid_consistency_type`,
                        map(resource.oralDiet.fluidConsistencyType, (type) => type.text)
                    ),
                    ui.string(
                        `${i18n}.oral_diet.texture.modifier`,
                        map(resource.oralDiet.texture, (texture) => texture.modifier?.text)
                    ),
                    ui.string(
                        `${i18n}.oral_diet.texture.food_type`,
                        map(resource.oralDiet.texture, (texture) => texture.foodType?.text)
                    ),
                    ...optional(ui.string(`${i18n}.comment`, resource.comment)),
                ],
            },
            {
                id: `summary.${i18n}.group_period`,
                label: formatMessage(`summary.group_period`),
                children: [ui.dateTime(`${i18n}.date_time`, resource.dateTime)],
            },
            {
                id: `summary.${i18n}.group_performer`,
                label: formatMessage(`summary.group_recorded_by`),
                children: [
                    ui.reference(`fhir.x.performer`, resource.orderer),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
