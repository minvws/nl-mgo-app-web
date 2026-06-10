import { cloneDeep } from 'lodash-es';
import { JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';
import { replaceDefinitionRefs } from '../../shared/definitionRefs/definitionRefs.js';

export interface DeduplicateNonExportedDefinitionsOptions {
    rootDefinitionNames: ReadonlySet<string>;
}

/**
 * Collapses duplicate generator definitions (e.g. many `MgoCode_Of_*` stubs with the
 * same shape after widening string literal union enums) by keeping one canonical entry per signature.
 */
export function deduplicateNonExportedDefinitions(
    schema: SchemaWithDefinitions,
    options: DeduplicateNonExportedDefinitionsOptions
): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    const definitions = schemaClone.definitions;
    const signatureToCanonical = new Map<string, string>();
    const renameMap = new Map<string, string>();

    for (const [name, definition] of Object.entries(definitions)) {
        if (options.rootDefinitionNames.has(name)) {
            continue;
        }

        const signature = definitionSignature(definition);
        const canonical = signatureToCanonical.get(signature);

        if (!canonical) {
            signatureToCanonical.set(signature, name);
            continue;
        }

        const preferred = preferCanonicalDefinitionName(canonical, name);

        if (preferred === canonical) {
            renameMap.set(name, canonical);
            continue;
        }

        renameMap.set(canonical, preferred);
        signatureToCanonical.set(signature, preferred);

        for (const [duplicate, target] of renameMap.entries()) {
            if (target === canonical) {
                renameMap.set(duplicate, preferred);
            }
        }
    }

    replaceDefinitionRefs(schemaClone, renameMap);

    for (const duplicate of renameMap.keys()) {
        delete definitions[duplicate];
    }

    return schemaClone;
}

function preferCanonicalDefinitionName(current: string, challenger: string): string {
    const isStringVariant = (name: string) => name.endsWith('_Of_string');

    if (isStringVariant(challenger) && !isStringVariant(current)) {
        return challenger;
    }

    if (isStringVariant(current) && !isStringVariant(challenger)) {
        return current;
    }

    return challenger.length < current.length ? challenger : current;
}

function definitionSignature(definition: JSONSchema7Definition): string {
    return JSON.stringify(normalizeSchemaForSignature(definition));
}

function normalizeSchemaForSignature(node: unknown): unknown {
    if (node === null || node === undefined) {
        return node;
    }

    if (Array.isArray(node)) {
        const normalized = node.map((entry) => normalizeSchemaForSignature(entry));

        return normalized.length === 1 ? normalized[0] : normalized;
    }

    if (typeof node !== 'object') {
        return node;
    }

    const objectNode = node as Record<string, unknown>;
    const normalized: Record<string, unknown> = {};

    for (const key of Object.keys(objectNode).sort()) {
        if (key === 'title' || key === 'description') {
            continue;
        }

        let value = normalizeSchemaForSignature(objectNode[key]);

        if (
            key === 'type' &&
            Array.isArray(value) &&
            value.length === 1 &&
            typeof value[0] === 'string'
        ) {
            value = value[0];
        }

        normalized[key] = value;
    }

    return normalized;
}
