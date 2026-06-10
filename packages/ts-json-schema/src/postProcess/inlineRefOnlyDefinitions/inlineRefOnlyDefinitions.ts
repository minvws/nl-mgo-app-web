import { cloneDeep } from 'lodash-es';
import { JSONSchema7, JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';
import {
    definitionNameFromRef,
    replaceDefinitionRefs,
} from '../../shared/definitionRefs/definitionRefs.js';

export interface InlineRefOnlyDefinitionsOptions {
    rootDefinitionNames?: ReadonlySet<string>;
}

/**
 * Collapses passthrough definitions that only contain a `$ref`.
 * E.g. `MgoDateTime: { $ref: "#/definitions/PrimitiveValueType_Of_dateTime__DateTimeString" }`
 * becomes an inlined object schema on `MgoDateTime`, with stub definitions removed and
 * `$ref` targets rewritten to the canonical definition name.
 */
export function inlineRefOnlyDefinitions(
    schema: SchemaWithDefinitions,
    options: InlineRefOnlyDefinitionsOptions = {}
): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    const definitions = schemaClone.definitions;
    const renameMap = new Map<string, string>();
    const deleteNames = new Set<string>();

    for (const [name, definition] of Object.entries(definitions)) {
        if (!isRefOnlyDefinition(definition)) {
            continue;
        }

        const chain = collectRefChain(name, definitions);
        const resolvedName = chain[chain.length - 1];
        const resolvedDefinition = definitions[resolvedName];

        if (
            !resolvedDefinition ||
            resolvedName === name ||
            isRefOnlyDefinition(resolvedDefinition)
        ) {
            continue;
        }

        if (options.rootDefinitionNames?.has(resolvedName)) {
            continue;
        }

        definitions[name] = cloneDeep(resolvedDefinition);

        for (const alias of chain.slice(1)) {
            renameMap.set(alias, name);
            deleteNames.add(alias);
        }
    }

    replaceDefinitionRefs(schemaClone, renameMap);

    for (const name of deleteNames) {
        delete definitions[name];
    }

    return schemaClone;
}

function isRefOnlyDefinition(definition: JSONSchema7Definition): definition is JSONSchema7 {
    if (!definition || typeof definition !== 'object' || Array.isArray(definition)) {
        return false;
    }

    const keys = Object.keys(definition);

    return keys.length === 1 && typeof definition.$ref === 'string';
}

function collectRefChain(
    name: string,
    definitions: SchemaWithDefinitions['definitions']
): string[] {
    const chain = [name];
    const visited = new Set<string>([name]);

    while (true) {
        const current = chain[chain.length - 1];
        const definition = definitions[current];

        if (!isRefOnlyDefinition(definition)) {
            break;
        }

        const targetName = definitionNameFromRef(definition.$ref!);

        if (!targetName || visited.has(targetName)) {
            break;
        }

        chain.push(targetName);
        visited.add(targetName);
    }

    return chain;
}
