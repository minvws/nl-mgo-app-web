import { noopLogger } from '@minvws/mgo-logging';
import { expectJson } from '@minvws/mgo-utils/test/shared';
import { URL, fileURLToPath } from 'node:url';
import { SchemaGenerator } from 'ts-json-schema-generator';
import { afterEach, expect, test, vi } from 'vitest';
import { type JSONSchema7 } from '../schemaTypes.js';
import { generateJsonSchema } from './generateJsonSchema.js';

export const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url));

afterEach(() => vi.restoreAllMocks());

test('01 - generates a JSON Schema from a TypeScript file', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/01/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/01/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/01/schema.snap.json');
});

test('02 - can handle generic type aliases', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/02/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/02/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/02/schema.snap.json');
});

test('03 - generic type names are normalized', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/03/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/03/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/03/schema.snap.json');
});

test('04 - resolves nested generic type aliases without infinite recursion', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/04/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/04/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/04/schema.snap.json');
});

test('05 - preserves string literal types from ReturnType expansion', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/05/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/05/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/05/schema.snap.json');
});

test('06 - reuses named element types in map ReturnType arrays', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/06/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/06/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/06/schema.snap.json');
});

test('07 - expands instantiated generic aliases like WithFlag<T>', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/07/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/07/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/07/schema.snap.json');
});

test('08 - expands Partial array item properties', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/08/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/08/types.ts'),
        logger: noopLogger,
    });

    expect(
        (schema.definitions.PartialArrayRoot as JSONSchema7 | undefined)?.properties?.items
    ).toMatchObject({
        type: 'array',
        items: {
            type: 'object',
            properties: {
                itemId: { type: 'string' },
            },
        },
    });
});

test('09 - preserves ReturnType properties with template literals and primitive wrappers', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/09/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/09/types.ts'),
        logger: noopLogger,
    });

    await expectJson(schema).toMatchFileSnapshot('./fixtures/09/schema.snap.json');

    expect(
        (schema.definitions.ExpandedReturnType as JSONSchema7 | undefined)?.properties
    ).toMatchObject({
        referenceId: { type: 'string' },
        startDateTime: {
            $ref: '#/definitions/DateTimeValue',
        },
        boundedRange: {
            type: 'object',
            properties: {
                start: { type: 'string' },
                end: { type: 'string' },
            },
        },
    });
});

test('10 - prunes unused generator stub definitions', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/10/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/10/types.ts'),
        logger: noopLogger,
    });

    const schemaText = JSON.stringify(schema);
    const unreferenced = Object.keys(schema.definitions).filter(
        (name) => !schemaText.includes(`#/definitions/${name}`)
    );
    const generatorStubs = unreferenced.filter(
        (name) =>
            name.startsWith('ProfileMeta_Of') ||
            name.startsWith('ValueKind_Of_') ||
            name.startsWith('TypedPrimitive_Of_')
    );

    expect(generatorStubs).toEqual([]);

    expect(Object.keys(schema.definitions).sort()).toEqual([
        'CodeValue',
        'DateTimeValue',
        'ExportedRoot',
        'ProfileMeta',
    ]);

    expect(schema.definitions.DateTimeValue).toMatchObject({
        type: 'object',
        properties: {
            _type: { const: 'dateTime' },
        },
    });
    expect(schema.definitions.TypedPrimitive_Of_dateTime__string).toBeUndefined();
});

test('11 - ReturnType exported types include referenceId and dateTime fields', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/11/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/11/types.ts'),
        logger: noopLogger,
    });

    expect(
        (schema.definitions.ExportedRecord as JSONSchema7 | undefined)?.properties
    ).toMatchObject({
        referenceId: { type: 'string' },
        startDateTime: {
            $ref: '#/definitions/DateTimeField',
        },
        endDateTime: {
            $ref: '#/definitions/DateTimeField',
        },
    });
});

test('12 - schema only keeps the named re-exported root definition', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/12/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/12/types.ts'),
        logger: noopLogger,
    });

    expect(Object.keys(schema.definitions).sort()).toEqual(['ExportedOnly']);
});

test('13 - expands instantiated intersection aliases such as ExtensionValue<T>', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/13/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/13/types.ts'),
        logger: noopLogger,
    });

    expect(schema.definitions.ExtensionValue).toBeUndefined();
    expect(
        (schema.definitions.FamilyChild as JSONSchema7 | undefined)?.properties?.livingAtHome
    ).toEqual({
        $ref: '#/definitions/ExtensionValue_Of_BooleanValue',
    });
    expect(schema.definitions.ExtensionValue_Of_BooleanValue).toMatchObject({
        type: 'object',
        properties: {
            _ext: { type: 'boolean' },
            _type: { type: 'string', const: 'boolean' },
            value: { type: 'boolean' },
        },
    });
});

test('14 - renames anonymous extension value definitions from parent property paths', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/14/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/14/types.ts'),
        logger: noopLogger,
    });

    expect(Object.keys(schema.definitions).some((name) => /structure_\d+/.test(name))).toBe(false);
    expect(
        (schema.definitions.ExampleResource as JSONSchema7 | undefined)?.properties?.extensionField
    ).toEqual({
        $ref: '#/definitions/ExampleResource_extensionField',
    });
    expect(schema.definitions.ExampleResource_extensionField).toMatchObject({
        type: 'object',
        properties: {
            _ext: { type: 'boolean' },
            indicator: { type: 'boolean' },
        },
    });
});

test('15 - widens string literal union enums but keeps const discriminators', async () => {
    const schema = generateJsonSchema({
        tsConfig: resolvePath('./fixtures/15/tsconfig.json'),
        sourceFile: resolvePath('./fixtures/15/types.ts'),
        logger: noopLogger,
    });

    const record = schema.definitions.ExportedRecord as JSONSchema7 | undefined;
    const narrowedField = record?.properties?.narrowedField as JSONSchema7 | undefined;
    const stubName =
        typeof narrowedField?.$ref === 'string'
            ? narrowedField.$ref.replace('#/definitions/', '')
            : undefined;
    const stubDefinition = stubName
        ? (schema.definitions[stubName] as JSONSchema7 | undefined)
        : undefined;
    const unionMember = narrowedField?.anyOf?.find(
        (member) => member && typeof member === 'object' && member.properties
    ) as JSONSchema7 | undefined;
    const fieldProperties =
        unionMember?.properties ?? narrowedField?.properties ?? stubDefinition?.properties;

    expect(fieldProperties?._type).toEqual({
        type: 'string',
        const: 'code',
    });
    expect(fieldProperties?.value).toEqual({
        type: 'string',
    });
});

test('throws an error if the TS config file does not exist', async () => {
    const invalidPath = 'invalid/path/to/tsconfig.json';
    expect(() =>
        generateJsonSchema({
            tsConfig: invalidPath,
            sourceFile: resolvePath('./fixtures/01/types.ts'),
            logger: noopLogger,
        })
    ).toThrow(`TS config file does not exist: ${invalidPath}`);
});

test('throws an error if the source file does not exist', async () => {
    const invalidPath = 'invalid/path/to/types.ts';
    expect(() =>
        generateJsonSchema({
            tsConfig: resolvePath('./fixtures/01/tsconfig.json'),
            sourceFile: invalidPath,
            logger: noopLogger,
        })
    ).toThrow(`Source file does not exist: ${invalidPath}`);
});

test('Throws if no definitions are found', async () => {
    vi.spyOn(SchemaGenerator.prototype, 'createSchema').mockReturnValue({});

    expect(() =>
        generateJsonSchema({
            tsConfig: resolvePath('./fixtures/01/tsconfig.json'),
            sourceFile: resolvePath('./fixtures/01/types.ts'),
            logger: noopLogger,
        })
    ).toThrow('No definitions found');
});
