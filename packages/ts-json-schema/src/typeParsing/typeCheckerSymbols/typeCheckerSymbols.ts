/* eslint-disable @typescript-eslint/no-explicit-any */

import { ts } from 'ts-json-schema-generator';

export function getAliasSymbol(
    node: ts.TypeAliasDeclaration,
    typeChecker: ts.TypeChecker
): ts.Symbol | undefined {
    const symbol = typeChecker.getSymbolAtLocation(node.name);

    if (!symbol) {
        return undefined;
    }

    return symbol.flags & ts.SymbolFlags.Alias ? typeChecker.getAliasedSymbol(symbol) : symbol;
}

export function getTypeReferenceSymbol(
    node: ts.TypeReferenceNode,
    typeChecker: ts.TypeChecker
): ts.Symbol | undefined {
    const symbol = typeChecker.getSymbolAtLocation(node.typeName) ?? (node.typeName as any).symbol;

    if (!symbol) {
        return undefined;
    }

    return symbol.flags & ts.SymbolFlags.Alias ? typeChecker.getAliasedSymbol(symbol) : symbol;
}

export function referencesAliasSymbol(
    typeNode: ts.TypeNode,
    aliasSymbol: ts.Symbol | undefined,
    typeChecker: ts.TypeChecker
): boolean {
    if (!aliasSymbol) {
        return false;
    }

    let references = false;

    const visit = (node: ts.Node): void => {
        if (references) {
            return;
        }

        if (node.kind === ts.SyntaxKind.TypeReference) {
            const referenceSymbol = getTypeReferenceSymbol(
                node as ts.TypeReferenceNode,
                typeChecker
            );

            if (referenceSymbol === aliasSymbol) {
                references = true;
                return;
            }
        }

        ts.forEachChild(node, visit);
    };

    visit(typeNode);
    return references;
}

export function reentersExpandingAlias(
    typeNode: ts.TypeNode,
    expandingAliases: Set<ts.Symbol>,
    typeChecker: ts.TypeChecker
): boolean {
    if (expandingAliases.size === 0) {
        return false;
    }

    let reenters = false;

    const visit = (node: ts.Node): void => {
        if (reenters) {
            return;
        }

        if (node.kind === ts.SyntaxKind.TypeReference) {
            const referenceSymbol = getTypeReferenceSymbol(
                node as ts.TypeReferenceNode,
                typeChecker
            );

            if (referenceSymbol && expandingAliases.has(referenceSymbol)) {
                reenters = true;
                return;
            }
        }

        ts.forEachChild(node, visit);
    };

    visit(typeNode);
    return reenters;
}
