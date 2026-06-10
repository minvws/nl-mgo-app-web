import { expect, test } from 'vitest';
import { SchemaWithDefinitions } from '../../schemaTypes.js';
import { inlinePrimitiveDefinitions } from './inlinePrimitiveDefinitions.js';

test('inlinePrimitiveDefinitions inlines primitive definition refs', () => {
    const schema = inlinePrimitiveDefinitions({
        $schema: 'http://json-schema.org/draft-07/schema#',
        definitions: {
            Root: {
                type: 'object',
                properties: {
                    value: { $ref: '#/definitions/StringPrimitiveStub' },
                },
            },
            StringPrimitiveStub: { type: 'string' },
        },
    } satisfies SchemaWithDefinitions);

    expect(schema.definitions.Root).toEqual({
        type: 'object',
        properties: {
            value: { type: 'string' },
        },
    });
    expect(schema.definitions.StringPrimitiveStub).toBeUndefined();
});
