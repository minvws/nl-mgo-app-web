import { setupWithAppProviders } from '$test/helpers';
import { appMessage } from '@minvws/mgo-intl/test/shared';
import { screen, within } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { PdfDownloadLink } from './PdfDownloadLink';

beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:http://localhost');
    vi.spyOn(window, 'open').mockImplementation(() => null);
});

test('confirms pdf export and opens download', async () => {
    const createPdfBlob = vi.fn(async () => new Blob(['pdf']));
    const { user } = setupWithAppProviders(<PdfDownloadLink createPdfBlob={createPdfBlob} />);

    await user.click(screen.getByRole('button', { name: appMessage('export_pdf.menu.save_pdf') }));

    const dialog = await screen.findByRole('alertdialog');
    await user.click(
        within(dialog).getByRole('button', {
            name: appMessage('export_pdf.dialog.create_document'),
        })
    );

    expect(createPdfBlob).toHaveBeenCalledOnce();
    expect(window.open).toHaveBeenCalledWith('blob:http://localhost', '_blank');
});

test('closes dialog when pdf creation returns no blob', async () => {
    const createPdfBlob = vi.fn(async () => undefined);
    const { user } = setupWithAppProviders(<PdfDownloadLink createPdfBlob={createPdfBlob} />);

    await user.click(screen.getByRole('button', { name: appMessage('export_pdf.menu.save_pdf') }));

    const dialog = await screen.findByRole('alertdialog');
    await user.click(
        within(dialog).getByRole('button', {
            name: appMessage('export_pdf.dialog.create_document'),
        })
    );

    expect(window.open).not.toHaveBeenCalled();
});
