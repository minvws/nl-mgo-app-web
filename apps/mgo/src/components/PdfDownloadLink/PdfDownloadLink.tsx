import { FormattedMessage, useIntl } from '$/intl';
import { Button, ConfirmDialog } from '@minvws/mgo-ui';
import { useMutation } from '@tanstack/react-query';
import { type UIEvent, useState } from 'react';

export type PdfDownloadLinkProps = {
    readonly createPdfBlob: () => Promise<Blob | undefined>;
};

export function PdfDownloadLink({ createPdfBlob }: PdfDownloadLinkProps) {
    const [open, setOpen] = useState(false);
    const { formatMessage } = useIntl();

    const { mutateAsync: createPdf, isPending } = useMutation({
        mutationFn: createPdfBlob,
    });

    const handlePdfDownloadConfirmClick = async (event: UIEvent) => {
        event.preventDefault(); // prevent dialog from being closed

        /* v8 ignore else -- @preserve */
        const pdfBlob = await createPdf();
        if (pdfBlob) {
            const url = URL.createObjectURL(pdfBlob);
            window.open(url, '_blank');
        }
        setOpen(false);
    };

    return (
        <ConfirmDialog.Root open={open} onOpenChange={setOpen}>
            <ConfirmDialog.Trigger asChild>
                <Button variant="ghost" leftIcon="picture_as_pdf">
                    <FormattedMessage id="export_pdf.menu.save_pdf" />
                </Button>
            </ConfirmDialog.Trigger>

            <ConfirmDialog.Content
                closeButtonAriaLabel={formatMessage('common.voice_over_close')}
                title={formatMessage('export_pdf.dialog.heading')}
                description={formatMessage('export_pdf.dialog.subheading_web')}
                confirmButtonText={formatMessage('export_pdf.dialog.create_document')}
                cancelButtonText={formatMessage('common.cancel')}
                onConfirm={handlePdfDownloadConfirmClick}
                loadingSpinnerOnly
                loading={isPending}
                loadingTextScreenReader={formatMessage('pdf_viewer.loading')}
            />
        </ConfirmDialog.Root>
    );
}
