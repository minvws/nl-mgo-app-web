import { useHcim } from '$/hooks';
import { useIntl } from '$/intl';
import { Resource } from '$/store';
import { AppMessagesIds } from '@minvws/mgo-intl';
import { isNonNullish } from '@minvws/mgo-utils';
import { useCallback } from 'react';

export type HealthSubCategory = {
    heading: string;
    resources: Resource[];
};

export type CreatePdfBlobArgs = {
    readonly categoryHeading: string;
    readonly subCategories?: HealthSubCategory[];
};

export function useCategoryPdfBlob() {
    const { formatMessage, intl } = useIntl();
    const { getSummary } = useHcim();

    const createCategoryPdfBlob = useCallback(
        async ({ categoryHeading, subCategories }: CreatePdfBlobArgs) => {
            // load assets dynamically to avoid bundling them into the main bundle
            const { createCategoryPdf } = await import('@minvws/mgo-hcim-pdf');

            const today = Date.now();
            const date = intl.formatDate(today, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
            const time = intl.formatDate(today, {
                hour: 'numeric',
                minute: 'numeric',
            });
            const generatedAtLabel = formatMessage('export_pdf.subheading', { date, time });
            const footer = formatMessage('export_pdf.footer').replace(/\\n/g, '\n');

            if (!subCategories) {
                throw new Error('No category data');
            }

            const subCategorySchemas = subCategories.map((subCategory) => ({
                heading: formatMessage(subCategory.heading as AppMessagesIds),
                schemas: subCategory.resources.map(getSummary).filter(isNonNullish),
            }));

            const bytes = await createCategoryPdf({
                heading: categoryHeading,
                generatedAtLabel,
                subCategories: subCategorySchemas,
                noDataMessage: formatMessage('export_pdf.no_data'),
                footer,
                footerPaginationTemplate: formatMessage('export_pdf.page', {
                    currentPage: '{currentPage}',
                    totalPages: '{totalPages}',
                }),
            });

            return new Blob([bytes], { type: 'application/pdf' });
        },
        [formatMessage, intl, getSummary]
    );

    return { createCategoryPdfBlob };
}
