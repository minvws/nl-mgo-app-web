import { type Observation } from '@minvws/mgo-fhir/r3';
import { parse, parseObservationComponents } from '@minvws/mgo-hcim-parse';
import { generateUiSchema } from '@minvws/mgo-hcim-ui';
import { type ResourceConfig } from '../../../resourceTypes.js';
import { parseNlCoreObservationBase } from '../nlCoreObservation/nlCoreObservation.js';
import { card } from './card.js';
import { summary } from './summary.js';

const profile = 'http://nictiz.nl/fhir/StructureDefinition/zib-DrugUse'; // NOSONAR

/**
 * @see: https://simplifier.net/packages/nictiz.fhir.nl.stu3.zib2017/2.2.18/files/2317175
 */
function parseZibDrugUse(resource: Observation) {
    const { comment, effectivePeriod, identifier, performer, subject, valueCodeableConcept } =
        parseNlCoreObservationBase(resource);

    const component = parseObservationComponents(resource.component, {
        drugOrMedicationType: {
            coding: {
                system: 'http://snomed.info/sct', // NOSONAR
                code: '410942007',
            },
            type: 'codeableConcept',
        },
        routeOfAdministration: {
            coding: {
                system: 'http://snomed.info/sct', // NOSONAR
                code: '410675002',
            },
            type: 'codeableConcept',
        },
        amount: {
            coding: {
                system: 'http://snomed.info/sct', // NOSONAR
                code: '228390007',
            },
            type: 'string',
        },
    });

    return {
        ...parse.resourceMeta(resource, profile, 'R3'),

        // HCIM BasicElements-v1.0(2017EN)
        identifier,
        subject,
        effectivePeriod,
        performer,

        // HCIM DrugUse-v3.2(2017EN)
        valueCodeableConcept,
        comment,

        component: component && {
            ...component,
            drugOrMedicationType: component.drugOrMedicationType?.[0],
        },
    };
}

export type ZibDrugUse = ReturnType<typeof parseZibDrugUse>;

export const zibDrugUse = {
    profile,
    parse: parseZibDrugUse,
    uiSchema: generateUiSchema,
    summary,
    card,
} satisfies ResourceConfig<'R3', Observation, ZibDrugUse>;
