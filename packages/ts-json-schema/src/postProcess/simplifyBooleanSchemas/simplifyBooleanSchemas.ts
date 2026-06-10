import { cloneDeep } from 'lodash-es';
import { JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';

/**
 * Removes redundant `enum: [false, true]` from boolean schemas. The checker often
 * represents `boolean` as the union `false | true`, which ts-json-schema-generator
 * emits as both `type: boolean` and an enum.
 */
export function simplifyBooleanSchemas(schema: SchemaWithDefinitions): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    simplifyBooleanSchemasInNode(schemaClone);
    return schemaClone;
}

function simplifyBooleanSchemasInNode(node: JSONSchema7Definition): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            simplifyBooleanSchemasInNode(item);
        }
        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    if (node.type === 'boolean' && isRedundantBooleanEnum(node.enum)) {
        delete node.enum;
    }

    for (const value of Object.values(node)) {
        simplifyBooleanSchemasInNode(value);
    }
}

function isRedundantBooleanEnum(enumValue: unknown): boolean {
    if (!Array.isArray(enumValue) || enumValue.length !== 2) {
        return false;
    }

    return enumValue.includes(false) && enumValue.includes(true);
}
