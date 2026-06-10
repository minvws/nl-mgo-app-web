import { describe, expect, test } from 'vitest';
import { type JSONSchema7, SchemaWithDefinitions } from '../../schemaTypes.js';
import { widenStringLiteralUnionEnums } from './widenStringLiteralUnionEnums.js';

describe('widenStringLiteralUnionEnums', () => {
    test('removes enum from multi-value string literal unions', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        status: {
                            type: 'string',
                            enum: ['alpha', 'beta'],
                        },
                    },
                },
            },
        };

        const widened = widenStringLiteralUnionEnums(schema);

        expect(widened.definitions.Root).toEqual({
            type: 'object',
            properties: {
                status: { type: 'string' },
            },
        });
    });

    test('keeps single-value string const discriminators', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        kind: {
                            type: 'string',
                            const: 'fixed',
                        },
                    },
                },
            },
        };

        const widened = widenStringLiteralUnionEnums(schema);

        expect((widened.definitions.Root as JSONSchema7).properties?.kind).toEqual({
            type: 'string',
            const: 'fixed',
        });
    });

    test('keeps single-value string enums', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        only: {
                            type: 'string',
                            enum: ['solo'],
                        },
                    },
                },
            },
        };

        const widened = widenStringLiteralUnionEnums(schema);

        expect((widened.definitions.Root as JSONSchema7).properties?.only).toEqual({
            type: 'string',
            enum: ['solo'],
        });
    });

    test('does not widen non-string enums', () => {
        const schema: SchemaWithDefinitions = {
            definitions: {
                Root: {
                    type: 'object',
                    properties: {
                        count: {
                            type: 'number',
                            enum: [1, 2],
                        },
                    },
                },
            },
        };

        const widened = widenStringLiteralUnionEnums(schema);

        expect((widened.definitions.Root as JSONSchema7).properties?.count).toEqual({
            type: 'number',
            enum: [1, 2],
        });
    });
});
