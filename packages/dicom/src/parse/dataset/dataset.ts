import { isNullish } from '@minvws/mgo-utils';
import { RawDicomDataset } from '../../types/dicom.js';
import { DicomConfig, ParsedDicomDatasetFromConfig } from '../../types/index.js';
import { parseDicomValue } from '../dicomValue/dicomValue.js';

export function parseDicomDataset<T extends DicomConfig>(
    dataset: RawDicomDataset,
    config: T
): Partial<ParsedDicomDatasetFromConfig<T>> {
    type ParsedDataset = ParsedDicomDatasetFromConfig<T>;
    const result: Partial<ParsedDataset> = {};

    for (const [tag, fieldConfig] of Object.entries(config)) {
        const values = dataset[tag]?.Value;

        if (!values?.length) {
            continue;
        }

        const parsed = parseDicomValue(values, fieldConfig);

        if (isNullish(parsed)) {
            continue;
        }

        const key = fieldConfig.name as keyof ParsedDataset;
        result[key] = parsed as ParsedDataset[typeof key];
    }

    return result;
}
