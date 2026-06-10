import { DocumentReference } from '@minvws/mgo-fhir/r4';
import { parse } from '@minvws/mgo-hcim-parse';
import { generateUiSchema } from '@minvws/mgo-hcim-ui';
import { map } from '@minvws/mgo-utils';
import { type ResourceConfig } from '../../../resourceTypes.js';
import { card } from './card.js';

const profile = 'http://medmij.nl/fhir/StructureDefinition/bbs-DocumentReference'; // NOSONAR

/**
 * @see: https://simplifier.net/medmij-r4-image-availability/BbsDocumentReference/
 */
function parseBbsDocumentReference(resource: DocumentReference) {
    return {
        ...parse.resourceMeta(resource, profile, 'R4'),
        masterIdentifier: parse.identifier(resource.masterIdentifier),
        type: parse.codeableConcept(resource.type),
        subject: parse.reference(resource.subject),
        date: parse.dateTime(resource.date),
        author: map(resource.author, parse.reference),
        content: map(resource.content, (item) => ({
            attachment: parse.attachment(item.attachment),
            format: parse.coding(item.format),
        })),
        context: {
            period: parse.period(resource.context?.period),
            facilityType: parse.codeableConcept(resource.context?.facilityType),
            practiceSetting: parse.codeableConcept(resource.context?.practiceSetting),
            sourcePatientInfo: parse.reference(resource.context?.sourcePatientInfo),
        },
    };
}

export type R4BbsDocumentReference = ReturnType<typeof parseBbsDocumentReference>;

export const r4BbsDocumentReference = {
    profile,
    parse: parseBbsDocumentReference,
    uiSchema: generateUiSchema,
    card: card,
} satisfies ResourceConfig<'R4', DocumentReference, R4BbsDocumentReference>;
