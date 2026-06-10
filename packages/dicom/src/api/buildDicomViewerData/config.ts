import type { DicomConfig } from '../../types/index.js';

export const serieConfig = {
    '0020000D': { name: 'studyInstanceUid', vr: 'UI' },
    // ── General Series Module (PS3.3 C.7.3.1) ──────────────────────────────
    // Series-level grouping: ordered subset of a study. Modality drives
    // viewer chrome (windowing presets, cine controls, ...); BodyPartExamined
    // is useful as a series subtitle.
    '0020000E': { name: 'seriesInstanceUid', vr: 'UI' },
    '00080060': { name: 'modality', vr: 'CS' },
    '0008103E': { name: 'seriesDescription', vr: 'LO' },
    '00180015': { name: 'bodyPartExamined', vr: 'CS' },
} as const satisfies DicomConfig;

export const instanceConfig = {
    // ── SOP Common Module (PS3.3 C.12.1) ───────────────────────────────────
    // Identifies the DICOM object itself. `SopClassUid` is the primary
    // discriminator for what kind of payload this is (CT image, KOS
    // document, encapsulated PDF, ...).
    '00080016': { name: 'sopClassUid', vr: 'UI' },
    '00080018': { name: 'sopInstanceUid', vr: 'UI' },

    // ── General Image Module (PS3.3 C.7.6.1) ───────────────────────────────
    // Instance-level metadata. AcquisitionDate/Time is when the modality
    // captured the image; ContentDate/Time is when this IOD was finalised
    // (they usually agree but can differ for derived/processed images).
    // ImageComments is free text used as a viewer title fallback.
    '00200013': { name: 'instanceNumber', vr: 'IS' },
    '00204000': { name: 'imageComments', vr: 'LT' },
    '00080008': { name: 'imageType', vr: 'CS', multiple: true },

    // ── Multi-frame Module (PS3.3 C.7.6.6) ─────────────────────────────────
    // Distinguishes a multi-frame enhanced SOP (one instance, N frames)
    // from a classic single-frame SOP (N instances). The representative
    // frame is the source equipment's hint for which frame to use as a
    // thumbnail;
    '00280008': { name: 'numberOfFrames', vr: 'IS' },
    '00286010': { name: 'representativeFrameNumber', vr: 'US' },

    // ── Content Identification Macro (PS3.3 10.9)     ──────────────────────────
    // Human-readable content description set by the producing application.
    // The UI prefers this over `ImageComments` when both are present.
    '00700081': { name: 'contentDescription', vr: 'LO' },
} as const satisfies DicomConfig;
