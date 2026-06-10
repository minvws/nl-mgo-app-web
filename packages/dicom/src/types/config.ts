import type { ParseVr, SupportedVr } from '../parse/index.js';

export type DicomPrimitiveFieldConfig =
    | { name: string; vr: SupportedVr; multiple?: false }
    | { name: string; vr: SupportedVr; multiple: true };

// eslint-disable-next-line sonarjs/redundant-type-aliases
export type DicomFieldConfig = DicomPrimitiveFieldConfig; // | DicomSQFieldConfig;

export type DicomConfig = Record<string, DicomFieldConfig>;

export type ParsedDicomDatasetFromConfig<TConfig extends DicomConfig> = {
    -readonly [TTag in keyof TConfig as TConfig[TTag]['name']]: TConfig[TTag] extends {
        multiple: true;
        vr: infer TVr extends SupportedVr;
    }
        ? ParseVr<TVr>[]
        : TConfig[TTag] extends { vr: infer TVr extends SupportedVr }
          ? ParseVr<TVr>
          : never;
};
