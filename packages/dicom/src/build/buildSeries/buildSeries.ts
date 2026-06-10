import { parseDicomDataset, parseIdentifiers } from '../../parse/index.js';
import { DicomConfig, ParsedDicomDatasetFromConfig, RawDicomDataset } from '../../types/index.js';

export type DicomSerie<CSeries extends DicomConfig, CInstance extends DicomConfig> = Partial<
    ParsedDicomDatasetFromConfig<CSeries>
> & {
    instances: Partial<ParsedDicomDatasetFromConfig<CInstance>>[];
};

export function buildSeries<CSeries extends DicomConfig, CInstance extends DicomConfig>(
    dataset: RawDicomDataset[],
    options: {
        seriesConfig: CSeries;
        instanceConfig: CInstance;
    }
): DicomSerie<CSeries, CInstance>[] {
    const { seriesConfig, instanceConfig } = options;
    const seriesMap = new Map<string, DicomSerie<CSeries, CInstance>>();

    for (const record of dataset) {
        const { seriesInstanceUid, sopInstanceUid } = parseIdentifiers(record);
        const instance = parseDicomDataset(record, instanceConfig);
        const series = parseDicomDataset(record, seriesConfig);

        if (!seriesInstanceUid) continue;

        if (!seriesMap.has(seriesInstanceUid)) {
            seriesMap.set(seriesInstanceUid, { ...series, instances: [] } as DicomSerie<
                CSeries,
                CInstance
            >);
        }

        if (sopInstanceUid) {
            seriesMap.get(seriesInstanceUid)!.instances.push(instance);
        }
    }

    return Array.from(seriesMap.values());
}
