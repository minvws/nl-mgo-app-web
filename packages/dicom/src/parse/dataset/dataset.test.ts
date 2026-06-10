import { expect, test } from 'vitest';
import type { RawDicomDataset } from '../../types/dicom.js';
import { parseDicomDataset } from './dataset.js';

test('parses configured tags to configured field names', () => {
    const dataset = {
        '00100010': { vr: 'PN', Value: ['Doe^Jane'] },
        '00080060': { vr: 'CS', Value: ['CT'] },
        '00180050': { vr: 'FL', Value: ['1.25', '2.5'] },
    } satisfies RawDicomDataset;

    const config = {
        '00100010': { name: 'patientName', vr: 'PN' },
        '00080060': { name: 'modality', vr: 'CS' },
        '00180050': { name: 'sliceThickness', vr: 'FL', multiple: true },
    } as const;

    expect(parseDicomDataset(dataset, config)).toEqual({
        patientName: 'Doe^Jane',
        modality: 'CT',
        sliceThickness: [1.25, 2.5],
    });
});

test('skips fields that are missing or only contain empty values', () => {
    const dataset = {
        '00100010': { vr: 'PN', Value: [''] },
    } satisfies RawDicomDataset;

    const config = {
        '00100010': { name: 'patientName', vr: 'PN' },
        '00080060': { name: 'modality', vr: 'CS' },
    } as const;

    expect(parseDicomDataset(dataset, config)).toEqual({});
});
