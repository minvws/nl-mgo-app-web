import { createProgram, DEFAULT_CONFIG } from 'ts-json-schema-generator';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { collectExportedTypeNames } from './collectExportedTypeNames.js';

const fixturePath = (fixture: string, file: string) =>
    fileURLToPath(new URL(`./fixtures/${fixture}/${file}`, import.meta.url));

describe('collectExportedTypeNames', () => {
    test('collects exported interfaces and type aliases from a source file', () => {
        const typesFile = fixturePath('direct-exports', 'types.ts');
        const program = createProgram({
            ...DEFAULT_CONFIG,
            path: typesFile,
            tsconfig: fixturePath('direct-exports', 'tsconfig.json'),
            type: '*',
            functions: 'hide',
            jsDoc: 'none',
        });

        const names = collectExportedTypeNames(program, typesFile);

        expect([...names].sort()).toEqual(['ExportedInterface', 'ExportedType']);
    });

    test('collects only named re-exported types, not every type from the module', () => {
        const typesFile = fixturePath('named-re-export', 'types.ts');
        const program = createProgram({
            ...DEFAULT_CONFIG,
            path: typesFile,
            tsconfig: fixturePath('named-re-export', 'tsconfig.json'),
            type: '*',
            functions: 'hide',
            jsDoc: 'none',
        });

        const names = collectExportedTypeNames(program, typesFile);

        expect([...names]).toEqual(['ExportedOnly']);
    });

    test('collects all type exports for export type * re-exports', () => {
        const typesFile = fixturePath('star-re-export', 'types.ts');
        const program = createProgram({
            ...DEFAULT_CONFIG,
            path: typesFile,
            tsconfig: fixturePath('star-re-export', 'tsconfig.json'),
            type: '*',
            functions: 'hide',
            jsDoc: 'none',
        });

        const names = collectExportedTypeNames(program, typesFile);

        expect([...names].sort()).toEqual(['AnotherInternal', 'ExportedOnly', 'InternalType']);
    });

    test('collects type-only alias re-exports for export type * re-exports', () => {
        const typesFile = fixturePath('alias-re-export', 'types.ts');
        const program = createProgram({
            ...DEFAULT_CONFIG,
            path: typesFile,
            tsconfig: fixturePath('alias-re-export', 'tsconfig.json'),
            type: '*',
            functions: 'hide',
            jsDoc: 'none',
        });

        const names = collectExportedTypeNames(program, typesFile);

        expect([...names].sort()).toEqual(['AliasedInterface', 'DirectType']);
    });
});
