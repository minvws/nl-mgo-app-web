export type ExtensionValue<T extends object> = T & {
    _ext: boolean;
};

export type BooleanValue = {
    _type: 'boolean';
    value: boolean;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function parseChild() {
    return {
        livingAtHome: parse.extension(),
    };
}

const parse = {
    extension(): ExtensionValue<BooleanValue> | undefined {
        return {
            _ext: true,
            _type: 'boolean',
            value: true,
        };
    },
};

export type FamilyChild = ReturnType<typeof parseChild>;

export type SchemaTypes = {
    child: FamilyChild;
};
