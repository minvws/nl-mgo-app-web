import { describe, expect, test } from 'vitest';
import { type JSONSchema7, SchemaWithDefinitions } from '../../schemaTypes.js';
import {
    collectAnonymousDefinitionReferrers,
    definitionNameFromReferrers,
} from './collectAnonymousDefinitionReferrers/collectAnonymousDefinitionReferrers.js';
import { isAnonymousGeneratorDefinitionName } from './isAnonymousGeneratorDefinitionName/isAnonymousGeneratorDefinitionName.js';
import { renameAnonymousDefinitions } from './renameAnonymousDefinitions.js';

describe('isAnonymousGeneratorDefinitionName', () => {
    test('matches generator structure stubs', () => {
        expect(isAnonymousGeneratorDefinitionName('ExtensionValue_Of_structure_0_123')).toBe(true);
        expect(isAnonymousGeneratorDefinitionName('ExtensionValue_Of_BooleanValue')).toBe(false);
    });
});

describe('renameAnonymousDefinitions', () => {
    test('renames anonymous definitions from parent definition and property path', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                ExampleResource: {
                    type: 'object',
                    properties: {
                        extensionField: {
                            $ref: '#/definitions/ExtensionValue_Of_structure_0_123',
                        },
                    },
                },
                ExtensionValue_Of_structure_0_123: {
                    type: 'object',
                    properties: {
                        _ext: { type: 'boolean' },
                        indicator: {
                            $ref: '#/definitions/ExtensionValue_Of_BooleanValue',
                        },
                    },
                },
                ExtensionValue_Of_BooleanValue: {
                    type: 'object',
                    properties: {
                        _ext: { type: 'boolean' },
                        value: { type: 'boolean' },
                    },
                },
            },
        };

        const renamed = renameAnonymousDefinitions(schema, {
            rootDefinitionNames: new Set(['ExampleResource']),
        });

        expect(renamed.definitions.ExtensionValue_Of_structure_0_123).toBeUndefined();
        expect(renamed.definitions.ExampleResource_extensionField).toMatchObject({
            type: 'object',
            properties: {
                _ext: { type: 'boolean' },
            },
        });
        expect(
            (renamed.definitions.ExampleResource as JSONSchema7).properties?.extensionField
        ).toEqual({
            $ref: '#/definitions/ExampleResource_extensionField',
        });
        expect(renamed.definitions.ExtensionValue_Of_BooleanValue).toBeDefined();
    });

    test('uses the first sorted referrer when multiple exported roots share a definition', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                PrimaryRecord: {
                    type: 'object',
                    properties: {
                        entries: {
                            type: 'array',
                            items: {
                                $ref: '#/definitions/ExtensionValue_Of_structure_0_456',
                            },
                        },
                    },
                },
                AlternateRecord: {
                    type: 'object',
                    properties: {
                        entries: {
                            type: 'array',
                            items: {
                                $ref: '#/definitions/ExtensionValue_Of_structure_0_456',
                            },
                        },
                    },
                },
                ExtensionValue_Of_structure_0_456: {
                    type: 'object',
                    properties: {
                        _ext: { type: 'boolean' },
                    },
                },
            },
        };

        const renamed = renameAnonymousDefinitions(schema, {
            rootDefinitionNames: new Set(['PrimaryRecord', 'AlternateRecord']),
        });

        const referrers = collectAnonymousDefinitionReferrers(
            schema,
            new Set(['PrimaryRecord', 'AlternateRecord'])
        );
        expect(
            definitionNameFromReferrers(referrers.get('ExtensionValue_Of_structure_0_456')!)
        ).toBe('AlternateRecord_entries');
        expect(renamed.definitions.AlternateRecord_entries).toBeDefined();
        expect((renamed.definitions.AlternateRecord as JSONSchema7).properties?.entries).toEqual({
            type: 'array',
            items: {
                $ref: '#/definitions/AlternateRecord_entries',
            },
        });
        expect((renamed.definitions.PrimaryRecord as JSONSchema7).properties?.entries).toEqual({
            type: 'array',
            items: {
                $ref: '#/definitions/AlternateRecord_entries',
            },
        });
    });
});
