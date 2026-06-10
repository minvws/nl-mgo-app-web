interface DiscriminatedWrapper<T extends string, V> {
    _type: T;
    value: V;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function buildRecord() {
    return {
        narrowedField: undefined as DiscriminatedWrapper<'code', 'alpha' | 'beta'> | undefined,
    };
}

export type ExportedRecord = ReturnType<typeof buildRecord>;
