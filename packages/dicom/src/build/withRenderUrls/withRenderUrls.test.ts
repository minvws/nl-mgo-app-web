import { expect, test } from 'vitest';
import { withRenderUrls } from './withRenderUrls.js';

const BASE_URL = 'https://example.com/';
const STUDY = '1.2.3';
const SERIES = '1.2.4';
const SOP = '1.2.5';

function renderedUrl(study: string, series: string, sop: string, frame?: number): string {
    const framePath = frame ? `/frames/${frame}` : '';
    return `https://example.com/studies/${study}/series/${series}/instances/${sop}${framePath}/rendered`;
}

test('leaves instances unchanged when study, series, or sop uid is missing', () => {
    const options = { baseUrl: BASE_URL };

    expect(
        withRenderUrls(
            [{ seriesInstanceUid: SERIES, instances: [{ sopInstanceUid: SOP }] }],
            options
        )[0].instances[0]
    ).toEqual({ sopInstanceUid: SOP });

    expect(
        withRenderUrls(
            [{ studyInstanceUid: STUDY, instances: [{ sopInstanceUid: SOP }] }],
            options
        )[0].instances[0]
    ).toEqual({ sopInstanceUid: SOP });

    expect(
        withRenderUrls(
            [{ studyInstanceUid: STUDY, seriesInstanceUid: SERIES, instances: [{}] }],
            options
        )[0].instances[0]
    ).toEqual({});
});

test('adds render and thumbnail urls for a single-frame instance', () => {
    const [serie] = withRenderUrls(
        [
            {
                studyInstanceUid: STUDY,
                seriesInstanceUid: SERIES,
                instances: [{ sopInstanceUid: SOP }],
            },
        ],
        { baseUrl: BASE_URL }
    );

    const renderUrl = renderedUrl(STUDY, SERIES, SOP);
    const instance = serie.instances[0];

    expect(instance).toMatchObject({
        sopInstanceUid: SOP,
        renderUrl,
        frameUrls: undefined,
    });
    expect(instance.thumbnailUrl?.startsWith(renderUrl)).toBe(true);
});

test('adds frame urls for multi-frame instances', () => {
    const [serie] = withRenderUrls(
        [
            {
                studyInstanceUid: STUDY,
                seriesInstanceUid: SERIES,
                instances: [
                    {
                        sopInstanceUid: SOP,
                        numberOfFrames: 2,
                        representativeFrameNumber: 2,
                    },
                ],
            },
        ],
        { baseUrl: BASE_URL }
    );

    const renderUrl = renderedUrl(STUDY, SERIES, SOP, 2);
    const instance = serie.instances[0];

    expect(instance).toMatchObject({
        sopInstanceUid: SOP,
        numberOfFrames: 2,
        representativeFrameNumber: 2,
        renderUrl,
        frameUrls: [renderedUrl(STUDY, SERIES, SOP, 1), renderedUrl(STUDY, SERIES, SOP, 2)],
    });
    expect(instance.thumbnailUrl?.startsWith(renderUrl)).toBe(true);
});

test('defaults representative frame to 1 for multi-frame instances', () => {
    const [serie] = withRenderUrls(
        [
            {
                studyInstanceUid: STUDY,
                seriesInstanceUid: SERIES,
                instances: [{ sopInstanceUid: SOP, numberOfFrames: 2 }],
            },
        ],
        { baseUrl: BASE_URL }
    );

    expect(serie.instances[0].renderUrl).toBe(renderedUrl(STUDY, SERIES, SOP, 1));
});
