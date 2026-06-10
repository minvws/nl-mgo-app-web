function map<T, U>(items: T[] | undefined, iteratee: (item: T) => U): U[] | undefined {
    return items?.map(iteratee);
}

export type NamedItem = {
    id: string | undefined;
};

export function parseNamedItem(): NamedItem {
    return { id: undefined };
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function parseMappedRoot(input: { items?: unknown[] }) {
    return {
        items: map(input.items, parseNamedItem),
    };
}

export type MappedReturnType = ReturnType<typeof parseMappedRoot>;

// eslint-disable-next-line sonarjs/redundant-type-aliases
export type SchemaTypes = MappedReturnType;
