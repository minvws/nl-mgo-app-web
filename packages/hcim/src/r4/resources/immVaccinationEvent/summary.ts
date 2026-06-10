import { common, optional } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { SummarySchemaFunction } from '../../../resourceTypes.js';
import {
    immPharmaceuticalProductR4,
    R4ImmPharmaceuticalProduct,
} from '../immPharmaceuticalProduct/immPharmaceuticalProduct.js';
import { card } from './card.js';
import { type R4ImmVaccinationEvent } from './immVaccinationEvent.js';

export const i18n = 'r4.imm_vaccination_event';

export const summary: SummarySchemaFunction<R4ImmVaccinationEvent> = (resource, context) => {
    const { ui, formatMessage, resources } = context;

    const pharmaceuticalProduct = resources.find(
        (r): r is R4ImmPharmaceuticalProduct => r.profile === immPharmaceuticalProductR4.profile
    );

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(`summary.${i18n}.vaccine_code`, resource.vaccineCode),
                    ui.dateTime(`${i18n}.occurrence_date_time`, resource.occurrenceDateTime),
                    ui.codeableConcept(
                        `${i18n}.protocol_applied.target_disease.target_disease`,
                        resource.protocolApplied?.flatMap((p) => p.targetDisease.targetDisease)
                    ),
                    ...optional(ui.annotation(`${i18n}.note.text`, resource.note)),
                    ui.code(`${i18n}.status`, resource.status, {
                        i18nCode: 'rx.status',
                    }),
                    ...optional(
                        ui.string(
                            `r4.imm_pharmaceutical_product.batch.lot_number`,
                            pharmaceuticalProduct?.batch?.lotNumber
                        )
                    ),
                ],
            },
            {
                id: `summary.${i18n}.group_performer`,
                label: formatMessage(`summary.${i18n}.group_performer`),
                children: [
                    ...map(
                        resource.performer,
                        (x) => ui.reference(`fhir.x.performer`, x.administrator.actor),
                        true
                    ),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
