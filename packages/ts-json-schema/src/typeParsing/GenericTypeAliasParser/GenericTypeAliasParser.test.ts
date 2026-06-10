import { URL, fileURLToPath } from 'node:url';
import { DefinitionType, ts } from 'ts-json-schema-generator';
import { expect, test, vi } from 'vitest';
import { GenericTypeAliasParser } from './GenericTypeAliasParser.js';

export const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url));

test('GenericTypeAliasParser falls back to UnknownType when no typeNode can be created', () => {
    const node = ts.createSourceFile(
        'test.ts',
        'type MyAlias = SomeType<string>;',
        ts.ScriptTarget.ESNext,
        true
    ).statements[0] as ts.TypeAliasDeclaration;

    const program = {
        getTypeChecker: () => ({
            getSymbolAtLocation: () => undefined,
            getAliasedSymbol: (symbol: { name: string }) => symbol,
            getTypeAtLocation: () => ({}),
            getPropertiesOfType: () => [],
            isArrayType: () => false,
            typeToTypeNode: () => undefined,
        }),
    } as unknown as ts.Program;

    const createType = vi.fn().mockReturnValue({ getType: () => ({}) });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const parser = new GenericTypeAliasParser(program, { createType } as any);

    const result = parser.createType(node) as DefinitionType;
    expect(createType).toHaveBeenCalledWith(node.type, expect.anything());
    expect(result.getName()).toBe('MyAlias');
});

test('GenericTypeAliasParser breaks cycles by parsing the alias RHS', () => {
    const source = 'type Cycle = Cycle;';
    const sourceFile = ts.createSourceFile('test.ts', source, ts.ScriptTarget.ESNext, true);
    const cycleNode = sourceFile.statements[0] as ts.TypeAliasDeclaration;
    const cycleSymbol = { flags: 0, name: 'Cycle' };

    const innerType = { getType: () => ({ type: 'object' }) };
    const createType = vi.fn().mockReturnValue(innerType);

    const program = {
        getTypeChecker: () => ({
            getSymbolAtLocation: (node: ts.Node) =>
                ts.isIdentifier(node) && node.text === 'Cycle' ? cycleSymbol : undefined,
            getAliasedSymbol: (symbol: { name: string }) => symbol,
            getTypeAtLocation: () => ({}),
            getPropertiesOfType: () => [],
            isArrayType: () => false,
            typeToTypeNode: () => ts.factory.createTypeReferenceNode('Cycle', undefined),
        }),
    } as unknown as ts.Program;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const parser = new GenericTypeAliasParser(program, { createType } as any);

    const result = parser.createType(cycleNode) as DefinitionType;

    expect(result.getName()).toBe('Cycle');
    expect(createType).toHaveBeenCalledWith(cycleNode.type, expect.anything());
});
