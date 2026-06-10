import ts from 'typescript';
import { isExportedTypeSymbol } from './isExportedTypeSymbol/isExportedTypeSymbol.js';

export function getExportDeclarationTypeNames(
    statement: ts.ExportDeclaration,
    checker: ts.TypeChecker
): string[] {
    if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
        return statement.exportClause.elements.map((element) => element.name.text);
    }

    if (!statement.moduleSpecifier) {
        return [];
    }

    const moduleSymbol = checker.getSymbolAtLocation(statement.moduleSpecifier);

    if (!moduleSymbol) {
        return [];
    }

    return checker
        .getExportsOfModule(moduleSymbol)
        .filter((exportSymbol) => isExportedTypeSymbol(exportSymbol, checker))
        .map((exportSymbol) => exportSymbol.getName());
}
