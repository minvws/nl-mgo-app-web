import { RawDicomDataset } from '../../types/dicom.js';
import { DicomConfig, ParsedDicomDatasetFromConfig } from '../../types/index.js';
import { parseDicomDataset } from '../dataset/dataset.js';

const identifiersConfig = {
    '0020000D': { name: 'studyInstanceUid', vr: 'UI' },
    '0020000E': { name: 'seriesInstanceUid', vr: 'UI' },
    '00080018': { name: 'sopInstanceUid', vr: 'UI' },
} as const satisfies DicomConfig;

export type DicomDatasetIdentifiers = Partial<
    ParsedDicomDatasetFromConfig<typeof identifiersConfig>
>;

export function parseIdentifiers(dataset: RawDicomDataset): DicomDatasetIdentifiers {
    return parseDicomDataset(dataset, identifiersConfig);
}
