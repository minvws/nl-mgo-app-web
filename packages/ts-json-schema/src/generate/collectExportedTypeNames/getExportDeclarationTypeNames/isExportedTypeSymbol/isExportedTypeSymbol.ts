import ts from 'typescript';

export function isExportedTypeSymbol(exportSymbol: ts.Symbol, checker: ts.TypeChecker): boolean {
    if (exportSymbol.flags & ts.SymbolFlags.Type) {
        return true;
    }

    if (exportSymbol.flags & ts.SymbolFlags.Alias) {
        const aliasedSymbol = checker.getAliasedSymbol(exportSymbol);

        return !!(aliasedSymbol.flags & ts.SymbolFlags.Type);
    }

    return false;
}
