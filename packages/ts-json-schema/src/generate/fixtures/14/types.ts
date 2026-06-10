export type ExtensionValue<T extends object> = T & {
    _ext: boolean;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function parseExampleResource() {
    return {
        extensionField: parse.extensionField(),
    };
}

const parse = {
    extensionField(): ExtensionValue<{ indicator: boolean }> | undefined {
        return {
            _ext: true,
            indicator: true,
        };
    },
};

export type ExampleResource = ReturnType<typeof parseExampleResource>;

export type SchemaTypes = {
    resource: ExampleResource;
};
