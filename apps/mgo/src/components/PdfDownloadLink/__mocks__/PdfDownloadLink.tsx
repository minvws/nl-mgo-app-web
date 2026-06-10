import { FormattedMessage } from '$/intl';
import type { PdfDownloadLinkProps } from '../PdfDownloadLink';

export function PdfDownloadLink({ createPdfBlob }: PdfDownloadLinkProps) {
    return (
        <button type="button" onClick={() => createPdfBlob()}>
            <FormattedMessage id="export_pdf.menu.save_pdf" />
        </button>
    );
}
