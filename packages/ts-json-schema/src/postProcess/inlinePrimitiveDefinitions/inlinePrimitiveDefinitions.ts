import { cloneDeep } from 'lodash-es';
import { JSONSchema7, JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';
import { definitionNameFromRef } from '../../shared/definitionRefs/definitionRefs.js';

/**
 * Inlines definition entries that only describe a primitive (string/number/boolean),
 * so generated schemas do not contain many single-use primitive stub definitions.
 */
export function inlinePrimitiveDefinitions(schema: SchemaWithDefinitions): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    const definitions = schemaClone.definitions;

    const primitiveDefinitions = new Map<string, JSONSchema7>();
    for (const [name, definition] of Object.entries(definitions)) {
        const primitive = asPrimitiveDefinition(definition);
        if (primitive) {
            primitiveDefinitions.set(name, primitive);
        }
    }

    if (primitiveDefinitions.size === 0) {
        return schemaClone;
    }

    inlineRefsInNode(schemaClone as JSONSchema7Definition, primitiveDefinitions);

    for (const name of primitiveDefinitions.keys()) {
        delete definitions[name];
    }

    return schemaClone;
}

function asPrimitiveDefinition(definition: JSONSchema7Definition): JSONSchema7 | undefined {
    if (!definition || typeof definition !== 'object' || Array.isArray(definition)) {
        return undefined;
    }

    const { type, $ref, properties, items, allOf, anyOf, oneOf } = definition;
    if ($ref || properties || items || allOf || anyOf || oneOf) {
        return undefined;
    }

    if (type === 'string' || type === 'number' || type === 'boolean' || type === 'integer') {
        return { type };
    }

    if (Array.isArray(type) && type.every((entry) => typeof entry === 'string')) {
        const unique = [...new Set(type)];
        if (
            unique.every((entry) => entry === 'string' || entry === 'number' || entry === 'boolean')
        ) {
            return { type: unique.length === 1 ? unique[0] : unique };
        }
    }

    return undefined;
}

function inlineRefsInNode(
    node: JSONSchema7Definition,
    primitiveDefinitions: Map<string, JSONSchema7>
): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            inlineRefsInNode(item, primitiveDefinitions);
        }
        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    if (typeof node.$ref === 'string') {
        const name = definitionNameFromRef(node.$ref);
        const primitive = name ? primitiveDefinitions.get(name) : undefined;

        if (primitive) {
            delete node.$ref;
            Object.assign(node, primitive);
        }
    }

    for (const value of Object.values(node)) {
        inlineRefsInNode(value, primitiveDefinitions);
    }
}
