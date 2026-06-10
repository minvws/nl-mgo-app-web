import {
    buildSeries,
    DicomSerie,
    RenderUrlOptions,
    SerieWithRenderUrls,
    withRenderUrls,
} from '../../build/index.js';
import { RawDicomDataset } from '../../types/index.js';
import { instanceConfig, serieConfig } from './config.js';

type BuiltSerie = DicomSerie<typeof serieConfig, typeof instanceConfig>;

export type DicomViewerSerieData = SerieWithRenderUrls<BuiltSerie>;

export function buildDicomViewerData(
    metadata: RawDicomDataset[],
    options: RenderUrlOptions
): DicomViewerSerieData[] {
    const series = buildSeries(metadata, {
        seriesConfig: serieConfig,
        instanceConfig: instanceConfig,
    });
    return withRenderUrls(series, options);
}
