import { isNonNullish } from '@minvws/mgo-utils';
import { RawDicomElement } from '../../types/dicom.js';
import type { DicomPrimitiveFieldConfig } from '../../types/index.js';
import { primitiveVrParserMap } from '../vrMap/vrMap.js';

function hasValue(value: unknown): value is NonNullable<typeof value> {
    return isNonNullish(value) && value !== '';
}

export function parseDicomValue(
    rawValues: RawDicomElement['Value'],
    fieldConfig: DicomPrimitiveFieldConfig
) {
    const parser = primitiveVrParserMap[fieldConfig.vr];
    const validValues = rawValues.filter(hasValue);

    if (!validValues?.length) {
        return undefined;
    }

    return fieldConfig.multiple
        ? validValues.map((value) => parser(value))
        : parser(validValues[0]);
}
