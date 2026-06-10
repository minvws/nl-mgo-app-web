import { describe, expect, test } from 'vitest';
import { SchemaWithDefinitions } from '../../schemaTypes.js';
import { pruneUnreferencedDefinitions } from './pruneUnreferencedDefinitions.js';

describe('pruneUnreferencedDefinitions', () => {
    test('keeps exported roots and $ref targets but drops orphaned stubs', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        code: { $ref: '#/definitions/MgoCode' },
                    },
                },
                MgoCode: { type: 'string' },
                MgoElementMeta_Of_unused: {
                    type: 'object',
                    properties: { _profile: { type: 'string' } },
                },
            },
        };

        const pruned = pruneUnreferencedDefinitions(schema, {
            rootDefinitionNames: new Set(['Root']),
        });

        expect(Object.keys(pruned.definitions).sort()).toEqual(['MgoCode', 'Root']);
    });

    test('keeps exported types that are never referenced via $ref', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                ExportedOnly: { type: 'string' },
                Orphan: { type: 'number' },
            },
        };

        const pruned = pruneUnreferencedDefinitions(schema, {
            rootDefinitionNames: new Set(['ExportedOnly']),
        });

        expect(pruned.definitions).toEqual({
            ExportedOnly: { type: 'string' },
        });
    });
});
