import { describe, expect, test } from 'vitest';
import { type JSONSchema7, SchemaWithDefinitions } from '../../schemaTypes.js';
import { compareAlphabeticalKeys, sortSchemaAlphabetically } from './sortSchemaAlphabetically.js';

describe('compareAlphabeticalKeys', () => {
    test('orders underscore before letters', () => {
        expect(['zebra', 'author', '_type'].sort(compareAlphabeticalKeys)).toEqual([
            '_type',
            'author',
            'zebra',
        ]);
    });
});

describe('sortSchemaAlphabetically', () => {
    test('sorts definition names and property names', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Zebra: { type: 'string' },
                Alpha: {
                    type: 'object',
                    properties: {
                        zebra: { type: 'string' },
                        _type: { type: 'string', const: 'code' },
                        author: { type: 'string' },
                    },
                    required: ['zebra', '_type', 'author'],
                },
            },
        };

        const sorted = sortSchemaAlphabetically(schema);

        expect(Object.keys(sorted.definitions)).toEqual(['Alpha', 'Zebra']);
        expect(Object.keys((sorted.definitions.Alpha as JSONSchema7).properties ?? {})).toEqual([
            '_type',
            'author',
            'zebra',
        ]);
        expect((sorted.definitions.Alpha as JSONSchema7).required).toEqual([
            '_type',
            'author',
            'zebra',
        ]);
    });

    test('sorts nested object properties', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        nested: {
                            type: 'object',
                            properties: {
                                z: { type: 'string' },
                                _a: { type: 'string' },
                            },
                        },
                    },
                },
            },
        };

        const sorted = sortSchemaAlphabetically(schema);
        const nested = (sorted.definitions.Root as JSONSchema7).properties?.nested as JSONSchema7;

        expect(Object.keys(nested.properties ?? {})).toEqual(['_a', 'z']);
    });
});
