import { expect, test } from 'vitest';
import type { RawDicomDataset } from '../../types/index.js';
import { buildSeries } from './buildSeries.js';

const seriesConfig = {
    '0020000E': { name: 'seriesInstanceUid', vr: 'UI' },
    '00080060': { name: 'modality', vr: 'CS' },
} as const;

const instanceConfig = {
    '00080018': { name: 'sopInstanceUid', vr: 'UI' },
    '00200013': { name: 'instanceNumber', vr: 'IS' },
} as const;

const SERIES_A = '1.2.3.4.5';
const SERIES_B = '1.2.3.4.6';
const SOP_1 = '1.2.3.4.5.1';
const SOP_2 = '1.2.3.4.5.2';
const SOP_B = '1.2.3.4.6.1';

function dicomRecord(options: {
    seriesUid?: string;
    sopUid?: string;
    modality?: string;
    instanceNumber?: string;
}): RawDicomDataset {
    const { seriesUid, sopUid, modality, instanceNumber } = options;
    const record: RawDicomDataset = {};

    if (seriesUid) {
        record['0020000E'] = { vr: 'UI', Value: [seriesUid] };
    }
    if (sopUid) {
        record['00080018'] = { vr: 'UI', Value: [sopUid] };
    }
    if (modality) {
        record['00080060'] = { vr: 'CS', Value: [modality] };
    }
    if (instanceNumber) {
        record['00200013'] = { vr: 'IS', Value: [instanceNumber] };
    }

    return record;
}

test('skips records without a series instance uid', () => {
    const result = buildSeries([dicomRecord({ sopUid: SOP_1 })], {
        seriesConfig,
        instanceConfig,
    });

    expect(result).toEqual([]);
});

test('creates a series with no instances when sop instance uid is missing', () => {
    const result = buildSeries([dicomRecord({ seriesUid: SERIES_A, modality: 'CT' })], {
        seriesConfig,
        instanceConfig,
    });

    expect(result).toEqual([{ seriesInstanceUid: SERIES_A, modality: 'CT', instances: [] }]);
});

test('groups instances under the same series uid', () => {
    const result = buildSeries(
        [
            dicomRecord({
                seriesUid: SERIES_A,
                sopUid: SOP_1,
                instanceNumber: '1',
                modality: 'CT',
            }),
            dicomRecord({
                seriesUid: SERIES_A,
                sopUid: SOP_2,
                instanceNumber: '2',
                modality: 'CT',
            }),
            dicomRecord({ seriesUid: SERIES_B, sopUid: SOP_B, modality: 'MR' }),
        ],
        { seriesConfig, instanceConfig }
    );

    expect(result).toEqual([
        {
            seriesInstanceUid: SERIES_A,
            modality: 'CT',
            instances: [
                { sopInstanceUid: SOP_1, instanceNumber: 1 },
                { sopInstanceUid: SOP_2, instanceNumber: 2 },
            ],
        },
        {
            seriesInstanceUid: SERIES_B,
            modality: 'MR',
            instances: [{ sopInstanceUid: SOP_B }],
        },
    ]);
});
