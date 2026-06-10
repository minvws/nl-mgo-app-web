interface Identifiers {
    studyInstanceUid: string;
    seriesInstanceUid: string;
    sopInstanceUid: string;
}

export function buildRenderUrl(
    baseUrl: string,
    identifiers: Identifiers,
    frameNumber?: number
): string {
    const trimmed = baseUrl.replace(/\/$/, '');
    const { studyInstanceUid, seriesInstanceUid, sopInstanceUid } = identifiers;
    return `${trimmed}/studies/${studyInstanceUid}/series/${seriesInstanceUid}/instances/${sopInstanceUid}${frameNumber ? `/frames/${frameNumber}` : ''}/rendered`;
}
