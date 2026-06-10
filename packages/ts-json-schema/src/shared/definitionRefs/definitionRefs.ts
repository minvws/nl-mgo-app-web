import { JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';

export const DEFINITION_REF_PREFIX = '#/definitions/';

export function definitionNameFromRef(ref: string): string | undefined {
    return ref.startsWith(DEFINITION_REF_PREFIX)
        ? ref.slice(DEFINITION_REF_PREFIX.length)
        : undefined;
}

export function collectReferencedDefinitionNames(schema: SchemaWithDefinitions): Set<string> {
    const referenced = new Set<string>();
    collectRefsInNode(schema, referenced);
    return referenced;
}

export function replaceDefinitionRefs(
    schema: SchemaWithDefinitions,
    renameMap: Map<string, string>
): void {
    if (renameMap.size === 0) {
        return;
    }

    replaceRefsInNode(schema, renameMap);
}

function collectRefsInNode(node: JSONSchema7Definition, referenced: Set<string>): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            collectRefsInNode(item, referenced);
        }
        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    if (typeof node.$ref === 'string') {
        const name = definitionNameFromRef(node.$ref);

        if (name) {
            referenced.add(name);
        }
    }

    for (const value of Object.values(node)) {
        collectRefsInNode(value, referenced);
    }
}

function replaceRefsInNode(node: JSONSchema7Definition, renameMap: Map<string, string>): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            replaceRefsInNode(item, renameMap);
        }
        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    if (typeof node.$ref === 'string') {
        const name = definitionNameFromRef(node.$ref);
        const mapped = name ? resolveRenameTarget(name, renameMap) : undefined;

        if (mapped) {
            node.$ref = `${DEFINITION_REF_PREFIX}${mapped}`;
        }
    }

    for (const value of Object.values(node)) {
        replaceRefsInNode(value, renameMap);
    }
}

function resolveRenameTarget(name: string, renameMap: Map<string, string>): string | undefined {
    let current = name;
    const visited = new Set<string>();

    while (renameMap.has(current)) {
        if (visited.has(current)) {
            return undefined;
        }

        visited.add(current);
        current = renameMap.get(current)!;
    }

    return current === name ? undefined : current;
}
