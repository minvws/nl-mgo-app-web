import { expect, test } from 'vitest';
import { buildRenderUrl } from './buildRenderUrl.js';

const STUDY = '1.2.3';
const SERIES = '1.2.4';
const SOP = '1.2.5';

const identifiers = {
    studyInstanceUid: STUDY,
    seriesInstanceUid: SERIES,
    sopInstanceUid: SOP,
};

test('builds instance render url and trims trailing slash from base url', () => {
    expect(buildRenderUrl('https://example.com/', identifiers)).toBe(
        `https://example.com/studies/${STUDY}/series/${SERIES}/instances/${SOP}/rendered`
    );
});

test('adds frame segment when frame number is provided', () => {
    expect(buildRenderUrl('https://example.com', identifiers, 2)).toBe(
        `https://example.com/studies/${STUDY}/series/${SERIES}/instances/${SOP}/frames/2/rendered`
    );
});
