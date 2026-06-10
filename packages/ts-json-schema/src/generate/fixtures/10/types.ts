/* eslint-disable @typescript-eslint/ban-ts-comment */
export interface ValueKind<T extends string = string> {
    _type: T;
}

export interface TypedPrimitive<T extends string = string, V = unknown> extends ValueKind<T> {
    value: V;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/no-empty-interface
export interface CodeValue<T extends string = string> extends TypedPrimitive<'code', T | string> {}

export interface ProfileMeta<T extends string = string> {
    _profile: T;
}

export type DateTimeValue = TypedPrimitive<'dateTime', string>;

// @ts-ignore
type UnusedLiteralCode = CodeValue<'literal'>; // eslint-disable-line @typescript-eslint/no-unused-vars
// @ts-ignore
type UnusedProfile = ProfileMeta<'http://example.org/unused'>; // eslint-disable-line @typescript-eslint/no-unused-vars

export type ExportedRoot = {
    code: CodeValue;
    meta: ProfileMeta;
    startDateTime?: DateTimeValue;
};
