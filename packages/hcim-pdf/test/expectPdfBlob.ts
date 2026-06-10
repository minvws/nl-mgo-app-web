import { PDFDocument } from '@pdfme/pdf-lib';
import { createHash } from 'node:crypto';
import { access, mkdir, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, resolve } from 'node:path';
import { expect } from 'vitest';

async function fileExists(filePath: string): Promise<boolean> {
    try {
        await access(filePath);
        return true;
    } catch {
        return false;
    }
}

async function shouldUpdateSnapshot(absolutePdfPath: string): Promise<boolean> {
    const snapshotState = expect.getState().snapshotState;
    const updateSnapshotMode = snapshotState?.snapshotUpdateState;

    if (updateSnapshotMode === 'all') {
        return true;
    }

    if (updateSnapshotMode !== 'new') {
        return false;
    }

    return !(await fileExists(absolutePdfPath));
}

function resolveFromTestPath(filePath: string): string {
    if (isAbsolute(filePath)) {
        return filePath;
    }

    const testPath = expect.getState().testPath;
    const baseDir = testPath ? dirname(testPath) : process.cwd();
    return resolve(baseDir, filePath);
}

export function expectPdfBlob(pdfBlob: Blob) {
    return {
        async toMatchFileSnapshot(pdfPath: `${string}.pdf`) {
            const absolutePdfPath = resolveFromTestPath(pdfPath);
            const snapshotJsonPath = absolutePdfPath.replace('.pdf', '.json');
            const pdfBytes = Buffer.from(await pdfBlob.arrayBuffer());
            const pdfDocument = await PDFDocument.load(pdfBytes);
            pdfDocument.setCreationDate(new Date(0));
            pdfDocument.setModificationDate(new Date(0));
            pdfDocument.setProducer('');
            pdfDocument.setCreator('');
            const normalizedPdfBytes = Buffer.from(
                await pdfDocument.save({
                    useObjectStreams: false,
                })
            );

            if (await shouldUpdateSnapshot(absolutePdfPath)) {
                await mkdir(dirname(absolutePdfPath), { recursive: true });
                await writeFile(absolutePdfPath, pdfBytes);
            }

            await expect({
                pageCount: pdfDocument.getPageCount(),
                fileType: pdfBlob.type,
                isPdfHeader: pdfBytes.toString('latin1', 0, 5) === '%PDF-',
                normalizedContentSha256: createHash('sha256')
                    .update(normalizedPdfBytes)
                    .digest('hex'),
            }).toMatchFileSnapshot(snapshotJsonPath);
        },
    };
}
