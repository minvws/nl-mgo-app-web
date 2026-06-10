import { common } from '@minvws/mgo-hcim-ui';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibVaccinationRecommendation } from './zibVaccinationRecommendation.js';

export const i18n = `r3.zib_vaccination_recommendation`;

export const summary: SummarySchemaFunction<ZibVaccinationRecommendation> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            ...(resource.recommendation?.map((recommendation, idx) => ({
                id: `summary.${i18n}.recommendation.${idx}`,
                children: [
                    ui.codeableConcept(
                        `summary.${i18n}.recommendation.vaccine_code`,
                        recommendation.vaccineCode
                    ),
                    ui.dateTime(`${i18n}.recommendation.date`, recommendation.date),
                ],
            })) ?? []),
            {
                id: `summary.${i18n}.group_prescriber`,
                label: formatMessage(`summary.${i18n}.group_prescriber`),
                children: [common.organization(context, context.organization)],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
