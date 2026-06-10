import { common } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibAllergyIntolerance } from './zibAllergyIntolerance.js';

export const i18n = 'r3.zib_allergy_intolerance';

export const summary: SummarySchemaFunction<ZibAllergyIntolerance> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(`${i18n}.code`, resource.code),
                    ...map(
                        resource.category,
                        (category) =>
                            ui.codeableConcept(
                                `${i18n}.category.allergie_categorie_codelijst`,
                                category.allergieCategorieCodelijst
                            ),
                        true
                    ),
                    ui.codeableConcept(
                        `${i18n}.criticality.critical_extent_codelist`,
                        resource.criticality.criticalExtentCodelist
                    ),
                    ...map(
                        resource.reaction,
                        (reaction) =>
                            ui.codeableConcept(
                                `${i18n}.reaction.manifestation`,
                                reaction.manifestation
                            ),
                        true
                    ),
                    ui.codeableConcept(
                        `${i18n}.clinical_status.allergie_status_codelijst`,
                        resource.clinicalStatus.allergieStatusCodelijst
                    ),
                    ui.code(`${i18n}.verification_status`, resource.verificationStatus),
                    ui.annotation(`${i18n}.note`, resource.note),
                ],
            },
            {
                id: `summary.${i18n}.group_important_data`,
                label: formatMessage(`summary.${i18n}.group_important_data`),
                children: [
                    ui.dateTime(`${i18n}.onset_date_time`, resource.onsetDateTime),
                    ui.dateTime(`${i18n}.last_occurrence`, resource.lastOccurrence),
                    ...map(
                        resource.reaction,
                        (reaction) =>
                            ui.codeableConcept(
                                `${i18n}.reaction.severity.severity_codelist`,
                                reaction.severity.severityCodelist
                            ),
                        true
                    ),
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
