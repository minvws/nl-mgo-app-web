import { describe, expect, test } from 'vitest';
import { type JSONSchema7, SchemaWithDefinitions } from '../../schemaTypes.js';
import { simplifyBooleanSchemas } from './simplifyBooleanSchemas.js';

describe('simplifyBooleanSchemas', () => {
    test('removes redundant false|true enum from boolean schemas', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Example: {
                    type: 'object',
                    properties: {
                        flag: {
                            type: 'boolean',
                            enum: [false, true],
                        },
                    },
                },
            },
        };

        const simplified = simplifyBooleanSchemas(schema);

        expect(simplified.definitions.Example).toMatchObject({
            properties: {
                flag: { type: 'boolean' },
            },
        });
        expect((simplified.definitions.Example as JSONSchema7).properties?.flag).not.toHaveProperty(
            'enum'
        );
    });

    test('keeps boolean enums that restrict to a single literal', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Example: {
                    type: 'object',
                    properties: {
                        onlyTrue: {
                            type: 'boolean',
                            enum: [true],
                        },
                    },
                },
            },
        };

        const simplified = simplifyBooleanSchemas(schema);

        expect((simplified.definitions.Example as JSONSchema7).properties?.onlyTrue).toEqual({
            type: 'boolean',
            enum: [true],
        });
    });
});
