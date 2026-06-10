import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { IheMhdMinimalDocumentReference } from './iheMhdMinimalDocumentReference.js';

/**
 * @see: https://simplifier.net/packages/nictiz.fhir.nl.stu3.zib2017/2.2.18/files/2317003
 */
export const card: CardDetailsFunction<IheMhdMinimalDocumentReference> = (resource, context) => {
    const { formatMessage } = context;

    return {
        title: resource.content?.[0]?.attachment?.title ?? formatMessage('fhir.unknown'),
        description: context.organization?.name,
    };
};
