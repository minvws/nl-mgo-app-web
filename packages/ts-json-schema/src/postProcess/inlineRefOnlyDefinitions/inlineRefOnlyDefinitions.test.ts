import { describe, expect, test } from 'vitest';
import { type JSONSchema7, SchemaWithDefinitions } from '../../schemaTypes.js';
import { inlineRefOnlyDefinitions } from './inlineRefOnlyDefinitions.js';

const resolvedObjectShape: JSONSchema7 = {
    type: 'object',
    additionalProperties: false,
    properties: {
        kind: { type: 'string', const: 'example' },
        value: { type: 'string' },
    },
    required: ['kind', 'value'],
};

describe('inlineRefOnlyDefinitions', () => {
    test('inlines a passthrough root definition and removes the stub target', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Parent: {
                    type: 'object',
                    properties: {
                        child: { $ref: '#/definitions/CanonicalAlias' },
                    },
                },
                CanonicalAlias: {
                    $ref: '#/definitions/RefOnlyStub',
                },
                RefOnlyStub: resolvedObjectShape,
            },
        };

        const inlined = inlineRefOnlyDefinitions(schema);

        expect(inlined.definitions.CanonicalAlias).toEqual(resolvedObjectShape);
        expect(inlined.definitions.RefOnlyStub).toBeUndefined();
        expect(inlined.definitions.Parent).toEqual({
            type: 'object',
            properties: {
                child: { $ref: '#/definitions/CanonicalAlias' },
            },
        });
    });

    test('skips inlining when the resolved target is an exported root', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    $ref: '#/definitions/Target',
                },
                Target: {
                    type: 'string',
                },
                CanonicalAlias: {
                    $ref: '#/definitions/RefOnlyStub',
                },
                RefOnlyStub: resolvedObjectShape,
            },
        };

        const inlined = inlineRefOnlyDefinitions(schema, {
            rootDefinitionNames: new Set(['Root', 'Target']),
        });

        expect(inlined.definitions.Root).toEqual({
            $ref: '#/definitions/Target',
        });
        expect(inlined.definitions.Target).toEqual({ type: 'string' });
        expect(inlined.definitions.CanonicalAlias).toEqual(resolvedObjectShape);
        expect(inlined.definitions.RefOnlyStub).toBeUndefined();
    });

    test('rewrites refs that pointed at the removed stub definition', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                CanonicalAlias: {
                    $ref: '#/definitions/RefOnlyStub',
                },
                RefOnlyStub: resolvedObjectShape,
                Consumer: {
                    type: 'object',
                    properties: {
                        value: {
                            $ref: '#/definitions/RefOnlyStub',
                        },
                    },
                },
            },
        };

        const inlined = inlineRefOnlyDefinitions(schema);

        expect(inlined.definitions.Consumer).toEqual({
            type: 'object',
            properties: {
                value: { $ref: '#/definitions/CanonicalAlias' },
            },
        });
    });
});
