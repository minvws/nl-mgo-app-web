import { cloneDeep } from 'lodash-es';
import { JSONSchema7, JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';

/**
 * Sort order for stable schema output. ASCII already places `_` before letters; this
 * uses locale-aware comparison for consistent cross-platform ordering.
 */
export function compareAlphabeticalKeys(left: string, right: string): number {
    return left.localeCompare(right, 'en', { sensitivity: 'base', numeric: true });
}

/**
 * Sorts `definitions` and every `properties` map in the schema alphabetically.
 */
export function sortSchemaAlphabetically(schema: SchemaWithDefinitions): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);

    sortSchemaNode(schemaClone);

    if (schemaClone.definitions) {
        schemaClone.definitions = sortRecord(schemaClone.definitions);
    }

    return schemaClone;
}

function sortRecord<T>(record: Record<string, T>): Record<string, T> {
    const sorted: Record<string, T> = {};

    for (const key of Object.keys(record).sort(compareAlphabeticalKeys)) {
        sorted[key] = record[key];
    }

    return sorted;
}

// eslint-disable-next-line sonarjs/cognitive-complexity
function sortSchemaNode(node: JSONSchema7Definition): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            sortSchemaNode(item);
        }
        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    const schemaNode = node as JSONSchema7 & SchemaWithDefinitions;

    if (schemaNode.definitions) {
        for (const definition of Object.values(schemaNode.definitions)) {
            sortSchemaNode(definition);
        }
    }

    if (schemaNode.properties) {
        for (const propertySchema of Object.values(schemaNode.properties)) {
            sortSchemaNode(propertySchema);
        }

        schemaNode.properties = sortRecord(schemaNode.properties);
    }

    if (Array.isArray(schemaNode.required)) {
        schemaNode.required = [...schemaNode.required].sort(compareAlphabeticalKeys);
    }

    if (schemaNode.items) {
        const items = Array.isArray(schemaNode.items) ? schemaNode.items : [schemaNode.items];

        for (const item of items) {
            sortSchemaNode(item);
        }
    }

    if (schemaNode.additionalProperties && typeof schemaNode.additionalProperties === 'object') {
        sortSchemaNode(schemaNode.additionalProperties);
    }

    for (const keyword of ['allOf', 'anyOf', 'oneOf'] as const) {
        const members = schemaNode[keyword];

        if (Array.isArray(members)) {
            for (const member of members) {
                sortSchemaNode(member);
            }
        }
    }

    if (schemaNode.not) {
        sortSchemaNode(schemaNode.not);
    }

    if (schemaNode.if) {
        sortSchemaNode(schemaNode.if);
    }

    if (schemaNode.then) {
        sortSchemaNode(schemaNode.then);
    }

    if (schemaNode.else) {
        sortSchemaNode(schemaNode.else);
    }
}
