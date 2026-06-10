import { HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { uiSchemaGroupToElements } from '../../toElements/index.js';
import { createPdf, CreatePdfOptions } from '../createPdf/createPdf.js';

export interface CreateUiSchemaPdfOptions extends Pick<
    CreatePdfOptions,
    'generatedAtLabel' | 'footer' | 'footerPaginationTemplate'
> {
    readonly schema: HealthUiSchema;
}

export async function createUiSchemaPdf({
    schema,
    generatedAtLabel,
    footer,
    footerPaginationTemplate,
}: CreateUiSchemaPdfOptions) {
    return createPdf({
        heading: schema.label,
        generatedAtLabel,
        footer,
        footerPaginationTemplate,
        elements: [
            ...schema.children
                .filter((group) => !group.excludeFromPrint)
                .flatMap(uiSchemaGroupToElements),
        ],
    });
}
