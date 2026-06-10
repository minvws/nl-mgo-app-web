import { HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { pageBreak } from '../../directives/index.js';
import { subCategoryToElements } from '../../toElements/index.js';
import { createPdf, CreatePdfOptions } from '../createPdf/createPdf.js';

export type SubCategory = {
    readonly heading: string;
    readonly schemas: HealthUiSchema[];
};

export interface CreateCategoryPdfOptions extends Pick<
    CreatePdfOptions,
    'heading' | 'generatedAtLabel' | 'footer' | 'footerPaginationTemplate'
> {
    readonly noDataMessage: string;
    readonly subCategories: SubCategory[];
}

export async function createCategoryPdf({
    noDataMessage,
    subCategories,
    heading,
    generatedAtLabel,
    footer,
    footerPaginationTemplate,
}: CreateCategoryPdfOptions) {
    const subCategoryElements = subCategories.flatMap((subCategory, index) => {
        const isNotLast = index < subCategories.length - 1;
        return [
            ...subCategoryToElements(subCategory, noDataMessage),
            ...(isNotLast ? [pageBreak()] : []),
        ];
    });

    return createPdf({
        heading,
        generatedAtLabel,
        footer,
        footerPaginationTemplate,
        elements: subCategoryElements,
    });
}
