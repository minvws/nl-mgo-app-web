import { useIntl } from '$/intl';
import { type HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { useCallback } from 'react';

export type CreateUiSchemaPdfBlobArgs = {
    readonly schema: HealthUiSchema;
};

export function useUiSchemaPdfBlob() {
    const { formatMessage, intl } = useIntl();

    const createUiSchemaPdfBlob = useCallback(
        async ({ schema }: CreateUiSchemaPdfBlobArgs) => {
            // load assets dynamically to avoid bundling them into the main bundle
            const { createUiSchemaPdf } = await import('@minvws/mgo-hcim-pdf');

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

            const bytes = await createUiSchemaPdf({
                schema,
                generatedAtLabel,
                footer,
                footerPaginationTemplate: formatMessage('export_pdf.page', {
                    currentPage: '{currentPage}',
                    totalPages: '{totalPages}',
                }),
            });

            return new Blob([bytes], { type: 'application/pdf' });
        },
        [formatMessage, intl]
    );

    return { createUiSchemaPdfBlob };
}
