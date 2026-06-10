import { type BlankPdf, type Schema, type Template } from '@pdfme/common';
import { generate } from '@pdfme/generator';
import { PDFDocument, rgb } from '@pdfme/pdf-lib';
import { fonts } from '../src/fonts/index.js';
import type { ContentBounds } from '../src/types/index.js';
import { expectPdfBlob } from './expectPdfBlob.js';

export async function expectMeasuredOutlinesSnapshot(options: {
    basePdf: BlankPdf;
    schema: Schema[];
    outlines: ContentBounds[];
    snapshotPath: `${string}.pdf`;
}): Promise<void> {
    const { basePdf, schema, outlines, snapshotPath } = options;

    const template: Template = {
        basePdf,
        schemas: [schema],
    };

    const bytes = await generate({
        template,
        options: { font: fonts },
        inputs: [{}],
    });

    const pdfDocument = await PDFDocument.load(bytes);
    const [page] = pdfDocument.getPages();
    const widthScale = page.getWidth() / basePdf.width;
    const heightScale = page.getHeight() / basePdf.height;

    for (const outline of outlines) {
        const outlineY = page.getHeight() - (outline.y + outline.height) * heightScale;
        page.drawRectangle({
            x: outline.x * widthScale,
            y: outlineY,
            width: outline.width * widthScale,
            height: outline.height * heightScale,
            borderColor: rgb(1, 0, 0),
            borderWidth: 1,
        });
    }

    const outlinedBytes = await pdfDocument.save();
    const blob = new Blob([outlinedBytes], { type: 'application/pdf' });
    await expectPdfBlob(blob).toMatchFileSnapshot(snapshotPath);
}
