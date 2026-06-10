export type WithFlag<T extends object> = T & {
    flagged: boolean;
};

export type TaggedValue = {
    _type: 'tagged';
};

export type FlaggedValue = WithFlag<TaggedValue>;

export type SchemaTypes = {
    value: FlaggedValue;
};
