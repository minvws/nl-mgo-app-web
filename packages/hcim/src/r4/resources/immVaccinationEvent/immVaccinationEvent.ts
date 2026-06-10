import { type Immunization } from '@minvws/mgo-fhir/r4';
import { filterCodeableConcept, oneOfValueX, parse } from '@minvws/mgo-hcim-parse';
import { generateUiSchema } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { type ResourceConfig } from '../../../resourceTypes.js';
import { vaccinationIndicationValueSet } from '../../valueSets/vaccinationIndication.js';
import { vaccinationMotiveValueSet } from '../../valueSets/vaccinationMotive.js';
import { ziekteWaarTegenGevaccineerdWordtWaardelijst } from '../../valueSets/ziekteWaarTegenGevaccineerdWordtWaardelijst.js';
import { card } from './card.js';
import { summary } from './summary.js';

const profile = 'http://nictiz.nl/fhir/StructureDefinition/imm-Vaccination-event'; // NOSONAR

/**
 * @see: https://simplifier.net/packages/nictiz.fhir.nl.r4.immunization/2.0.0/files/2641669
 */
function parseImmVaccinationEvent(resource: Immunization) {
    return {
        ...parse.resourceMeta(resource, profile, 'R4'),

        // zib Vaccination-v4.0(2020EN)
        ...oneOfValueX(resource, ['dateTime', 'string'], 'occurrence'),
        doseQuantity: parse.quantity(resource.doseQuantity),
        note: map(resource.note, parse.annotation),

        // ART-DECOR Dataset Vaccination-Immunization
        pharmaceuticalProduct: parse.extension(
            resource,
            'http://nictiz.nl/fhir/StructureDefinition/ext-imm-Vaccination.PharmaceuticalProduct', // NOSONAR
            'reference'
        ),
        identifier: map(resource.identifier, parse.identifier),
        status: parse.code(resource.status),
        vaccineCode: parse.codeableConcept(resource.vaccineCode),
        patient: parse.reference(resource.patient),
        location: parse.reference(resource.location),
        route: parse.codeableConcept(resource.route),
        performer: map(resource.performer, (p) => {
            const administratorFunction = filterCodeableConcept(p.function, {
                system: 'http://terminology.hl7.org/CodeSystem/v2-0443', // NOSONAR
                code: 'AP',
            });

            if (administratorFunction) {
                return {
                    administrator: {
                        actor: parse.reference(p.actor),
                    },
                };
            }

            return undefined;
        }),
        reasonCode: {
            vaccinationIndication: map(
                filterCodeableConcept(resource.reasonCode, vaccinationIndicationValueSet),
                parse.codeableConcept
            ),
            vaccinationMotive: map(
                filterCodeableConcept(resource.reasonCode, vaccinationMotiveValueSet),
                parse.codeableConcept
            ),
        },
        protocolApplied: map(resource.protocolApplied, (protocolApplied) => ({
            targetDisease: {
                targetDisease: map(
                    filterCodeableConcept(
                        protocolApplied?.targetDisease,
                        ziekteWaarTegenGevaccineerdWordtWaardelijst
                    ),
                    parse.codeableConcept,
                    true
                ),
            },
        })),
    };
}

export type R4ImmVaccinationEvent = ReturnType<typeof parseImmVaccinationEvent>;

export const r4ImmVaccinationEvent = {
    profile,
    parse: parseImmVaccinationEvent,
    uiSchema: generateUiSchema,
    summary,
    card,
} satisfies ResourceConfig<'R4', Immunization, R4ImmVaccinationEvent>;
