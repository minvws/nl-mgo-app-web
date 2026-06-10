import { buildRenderUrl } from '../buildRenderUrl/buildRenderUrl.js';

export interface BaseSerieInstance {
    sopInstanceUid?: string;
    numberOfFrames?: number;
    representativeFrameNumber?: number;
}

export interface BaseSerie<T extends BaseSerieInstance = BaseSerieInstance> {
    studyInstanceUid?: string;
    seriesInstanceUid?: string;
    instances: T[];
}

type RenderUrls = {
    renderUrl?: string;
    thumbnailUrl?: string;
    frameUrls?: string[];
};

export type SerieWithRenderUrls<T extends BaseSerie> = Omit<T, 'instances'> & {
    instances: (T['instances'][number] & RenderUrls)[];
};

export interface RenderUrlOptions {
    baseUrl: string;
}

function isMultiFrame(
    instance: BaseSerieInstance
): instance is BaseSerieInstance & { numberOfFrames: number } {
    return Boolean(instance.numberOfFrames && instance.numberOfFrames > 1);
}

export function withRenderUrls<T extends BaseSerie>(
    series: T[],
    options: RenderUrlOptions
): SerieWithRenderUrls<T>[] {
    const { baseUrl } = options;
    return series.map((serie) => ({
        ...serie,
        instances: serie.instances.map((instance) => {
            const { studyInstanceUid, seriesInstanceUid } = serie;
            const { sopInstanceUid } = instance;

            if (!studyInstanceUid || !seriesInstanceUid || !sopInstanceUid) {
                return instance;
            }

            const identifiers = { studyInstanceUid, seriesInstanceUid, sopInstanceUid };

            const multiFrame = isMultiFrame(instance);
            const representativeFrameNumber = instance.representativeFrameNumber ?? 1;
            const renderUrl = buildRenderUrl(
                baseUrl,
                identifiers,
                multiFrame ? representativeFrameNumber : undefined
            );
            const thumbnailUrl = `${renderUrl}?viewport=${encodeURIComponent('128,128')}`;
            const frameUrls = multiFrame
                ? Array.from({ length: instance.numberOfFrames }, (_, index) =>
                      buildRenderUrl(baseUrl, identifiers, index + 1)
                  )
                : undefined;

            return {
                ...instance,
                renderUrl,
                thumbnailUrl,
                frameUrls,
            };
        }),
    }));
}
