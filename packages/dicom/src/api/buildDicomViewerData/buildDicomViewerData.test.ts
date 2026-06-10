import { expectJson } from '@minvws/mgo-utils/test/shared';
import { test } from 'vitest';
import type { RawDicomDataset } from '../../types/index.js';
import { buildDicomViewerData } from './buildDicomViewerData.js';
import dicom01 from './fixtures/01/dicom.json' with { type: 'json' };
import dicom02 from './fixtures/02/dicom.json' with { type: 'json' };

function asMetadata(input: RawDicomDataset | RawDicomDataset[]): RawDicomDataset[] {
    return Array.isArray(input) ? input : [input];
}

test('01 - builds viewer data from a single instance', async () => {
    const options = { baseUrl: 'https://example.com' };
    const output = buildDicomViewerData(asMetadata(dicom01 as RawDicomDataset), options);

    await expectJson(output).toMatchFileSnapshot('./fixtures/01/snapshot.snap.json');
});

test('02 - groups instances into series', async () => {
    const options = { baseUrl: 'https://example.com' };
    const output = buildDicomViewerData(asMetadata(dicom02 as RawDicomDataset[]), options);

    await expectJson(output).toMatchFileSnapshot('./fixtures/02/snapshot.snap.json');
});
