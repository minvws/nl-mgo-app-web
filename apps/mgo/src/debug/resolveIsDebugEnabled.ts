interface ResolveIsDebugEnabledParams {
    readonly enableDebugMode: boolean;
    readonly search: string;
    readonly storedDebugValue: string | null;
}

const resolveBooleanString = (value: string | null): boolean | undefined => {
    if (value === 'true') {
        return true;
    }

    if (value === 'false') {
        return false;
    }

    return undefined;
};

export const resolveIsDebugEnabled = ({
    enableDebugMode,
    search,
    storedDebugValue,
}: ResolveIsDebugEnabledParams): boolean => {
    if (!enableDebugMode) {
        return false;
    }

    const debugQueryValue = new URLSearchParams(search).get('debug');
    const queryValue = resolveBooleanString(debugQueryValue);

    if (typeof queryValue === 'boolean') {
        return queryValue;
    }

    const storageValue = resolveBooleanString(storedDebugValue);

    return storageValue ?? false;
};
