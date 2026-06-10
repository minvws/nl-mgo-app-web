import { type Medication } from '@minvws/mgo-fhir/r4';
import { oneOfValueX, parse } from '@minvws/mgo-hcim-parse';
import { generateUiSchema } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { type ResourceConfig } from '../../../resourceTypes.js';

const profile = 'http://nictiz.nl/fhir/StructureDefinition/imm-PharmaceuticalProduct'; // NOSONAR

/**
 * @see: https://simplifier.net/packages/nictiz.fhir.nl.r4.immunization/2.0.0/files/2641667
 */
function parseImmPharmaceuticalProduct(resource: Medication) {
    return {
        ...parse.resourceMeta(resource, profile, 'R4'),

        // ART-DECOR Dataset Vaccination-Immunization
        identifier: map(resource.identifier, parse.identifier),
        batch: {
            lotNumber: parse.string(resource.batch?.lotNumber),
        },

        // zib PharmaceuticalProduct-v2.1.2(2020EN)
        description: parse.extension(
            resource,
            'http://nictiz.nl/fhir/StructureDefinition/ext-PharmaceuticalProduct.Description', // NOSONAR
            'string'
        ),
        code: {
            text: parse.string(resource.code?.text),
            coding: map(resource.code?.coding, parse.coding),
        },
        form: parse.codeableConcept(resource.form),
        ingredient: map(resource.ingredient, (ingredient) => ({
            ...oneOfValueX(ingredient, ['codeableConcept', 'reference'], 'item'),
            strength: parse.ratio(ingredient.strength),
        })),
    };
}

export type R4ImmPharmaceuticalProduct = ReturnType<typeof parseImmPharmaceuticalProduct>;

export const immPharmaceuticalProductR4 = {
    profile,
    parse: parseImmPharmaceuticalProduct,
    uiSchema: generateUiSchema,
} satisfies ResourceConfig<'R4', Medication, R4ImmPharmaceuticalProduct>;
