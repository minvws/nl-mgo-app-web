export type ValueParser<T> = (value: NonNullable<unknown>) => T;

export const parserMap = {
    text: (value: NonNullable<unknown>) => String(value),
} as const satisfies Record<string, ValueParser<unknown>>;

type ParsedOutputMap = {
    [TKey in keyof typeof parserMap]: ReturnType<(typeof parserMap)[TKey]>;
};

export type ParseOutput<TKey extends keyof typeof parserMap> = ParsedOutputMap[TKey];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const fieldMap = {
    title: { name: 'title', kind: 'text' as const },
} as const;

type FieldConfig = { name: string; kind: keyof typeof parserMap };

export type RecordFromFieldMap<TFields extends Record<string, FieldConfig>> = {
    -readonly [TField in keyof TFields as TFields[TField]['name']]: ParseOutput<
        TFields[TField]['kind']
    >;
};

export type NestedRecord<TFields extends Record<string, FieldConfig>> = Partial<
    RecordFromFieldMap<TFields>
> & {
    items: Partial<RecordFromFieldMap<typeof fieldMap>>[];
};

export type RootRecord = NestedRecord<typeof fieldMap>;

// eslint-disable-next-line sonarjs/redundant-type-aliases
export type SchemaTypes = RootRecord;
