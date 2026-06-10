import { type CardDetailsFunction } from '../../../resourceTypes.js';
import { R4BbsDocumentReference } from './bbsDocumentReference.js';

/**
 * @see: https://simplifier.net/medmij-r4-image-availability/BbsDocumentReference/
 */
export const card: CardDetailsFunction<R4BbsDocumentReference> = (resource, context) => {
    const { formatMessage } = context;

    return {
        title: resource.content?.[0]?.attachment?.title ?? formatMessage('fhir.unknown'),
        description: context.organization?.name,
    };
};
