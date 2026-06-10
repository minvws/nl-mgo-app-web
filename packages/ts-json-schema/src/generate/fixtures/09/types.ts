export interface TypedPrimitive<T extends string = string, V = unknown> {
    _type: T;
    value: V;
}

export type DateTimeValue = TypedPrimitive<'dateTime', string>;

export type DateTemplate = `${number}-${number}-${number}`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function parseExpandedRoot() {
    return {
        referenceId: 'Root/1' as `${string}/${string}`,
        startDateTime: undefined as DateTimeValue | undefined,
        boundedRange: {
            start: '2020-01-01' as DateTemplate,
            end: '2020-12-31' as DateTemplate,
        },
    };
}

export type ExpandedReturnType = ReturnType<typeof parseExpandedRoot>;
