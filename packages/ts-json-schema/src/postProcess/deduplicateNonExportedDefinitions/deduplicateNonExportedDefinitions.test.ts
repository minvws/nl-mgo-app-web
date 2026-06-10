import { describe, expect, test } from 'vitest';
import { type JSONSchema7, SchemaWithDefinitions } from '../../schemaTypes.js';
import { deduplicateNonExportedDefinitions } from './deduplicateNonExportedDefinitions.js';

const definitionAShape: JSONSchema7 = {
    type: 'object',
    additionalProperties: false,
    properties: {
        kind: { type: 'string', const: 'example' },
        value: { type: 'string' },
    },
    required: ['kind', 'value'],
};

describe('deduplicateNonExportedDefinitions', () => {
    test('merges duplicate non-exported definitions and rewrites $ref targets', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        first: { $ref: '#/definitions/DuplicateOfDefinitionANo2' },
                        second: { $ref: '#/definitions/DuplicateOfDefinitionANo1' },
                    },
                },
                DefinitionA: definitionAShape,
                DuplicateOfDefinitionANo1: definitionAShape,
                DuplicateOfDefinitionANo2: definitionAShape,
            },
        };

        const deduplicated = deduplicateNonExportedDefinitions(schema, {
            rootDefinitionNames: new Set(['DefinitionA', 'Root']),
        });

        expect(deduplicated.definitions.DuplicateOfDefinitionANo2).toBeUndefined();
        expect(deduplicated.definitions.DuplicateOfDefinitionANo1).toEqual(definitionAShape);
        expect(deduplicated.definitions.Root).toEqual({
            type: 'object',
            properties: {
                first: { $ref: '#/definitions/DuplicateOfDefinitionANo1' },
                second: { $ref: '#/definitions/DuplicateOfDefinitionANo1' },
            },
        });
    });

    test('treats single-element type arrays as equivalent to scalar types', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    $ref: '#/definitions/DuplicateOfDefinitionANo2',
                },
                DuplicateOfDefinitionANo1: {
                    ...definitionAShape,
                    properties: {
                        ...definitionAShape.properties,
                        value: { type: ['string'] },
                    },
                },
                DuplicateOfDefinitionANo2: definitionAShape,
            },
        };

        const deduplicated = deduplicateNonExportedDefinitions(schema, {
            rootDefinitionNames: new Set(['Root']),
        });

        expect(deduplicated.definitions.DuplicateOfDefinitionANo2).toBeUndefined();
        expect(deduplicated.definitions.Root).toEqual({
            $ref: '#/definitions/DuplicateOfDefinitionANo1',
        });
    });
});
