/** DICOM PS3.5 Table 6.2-1 Value Representations */
export type Vr =
    | 'AE'
    | 'AS'
    | 'AT'
    | 'CS'
    | 'DA'
    | 'DS'
    | 'DT'
    | 'FD'
    | 'FL'
    | 'IS'
    | 'LO'
    | 'LT'
    | 'OB'
    | 'OD'
    | 'OF'
    | 'OL'
    | 'OV'
    | 'OW'
    | 'PN'
    | 'SH'
    | 'SL'
    | 'SQ'
    | 'SS'
    | 'ST'
    | 'SV'
    | 'TM'
    | 'UC'
    | 'UI'
    | 'UL'
    | 'UN'
    | 'UR'
    | 'US'
    | 'UT'
    | 'UV';

export type RawDicomElement = {
    vr: Vr;
    Value: unknown[];
};

export type RawDicomDataset = Record<string, RawDicomElement>;

export interface DicomSeriesIdentifier {
    seriesInstanceUID: string;
}

export interface DicomInstanceIdentifier extends DicomSeriesIdentifier {
    sopInstanceUid: string;
}
