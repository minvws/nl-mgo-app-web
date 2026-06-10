import { cloneDeep } from 'lodash-es';
import { JSONSchema7, JSONSchema7Definition, SchemaWithDefinitions } from '../../schemaTypes.js';

/**
 * Widens string literal unions that ts-json-schema-generator emits as `enum` to plain
 * `string`. Single-value `const` discriminators (e.g. `_type`) are left unchanged.
 */
export function widenStringLiteralUnionEnums(schema: SchemaWithDefinitions): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    widenStringLiteralUnionEnumsInNode(schemaClone);
    return schemaClone;
}

function widenStringLiteralUnionEnumsInNode(node: JSONSchema7Definition): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            widenStringLiteralUnionEnumsInNode(item);
        }
        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    const schemaNode = node as JSONSchema7;

    if (hasStringType(schemaNode.type) && isStringLiteralUnionEnum(schemaNode.enum)) {
        delete schemaNode.enum;
    }

    for (const value of Object.values(node)) {
        widenStringLiteralUnionEnumsInNode(value);
    }
}

function hasStringType(type: JSONSchema7['type']): boolean {
    if (type === 'string') {
        return true;
    }

    return Array.isArray(type) && type.includes('string');
}

function isStringLiteralUnionEnum(enumValue: unknown): enumValue is string[] {
    if (!Array.isArray(enumValue) || enumValue.length <= 1) {
        return false;
    }

    return enumValue.every((member) => typeof member === 'string');
}
