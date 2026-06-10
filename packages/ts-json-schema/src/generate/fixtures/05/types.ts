const literalTag = 'fixed' as const;

function makeTagged<T extends string>(tag: T) {
    return { tag } as const satisfies { tag: T };
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function buildRoot() {
    return makeTagged(literalTag);
}

export type LiteralReturnType = ReturnType<typeof buildRoot>;

// eslint-disable-next-line sonarjs/redundant-type-aliases
export type SchemaTypes = LiteralReturnType;
