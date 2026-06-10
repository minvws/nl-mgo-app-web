import ts from 'typescript';

export function getDirectExportTypeName(statement: ts.Statement): string | undefined {
    if (!ts.isTypeAliasDeclaration(statement) && !ts.isInterfaceDeclaration(statement)) {
        return undefined;
    }

    // eslint-disable-next-line sonarjs/bitwise-operators
    if (ts.getCombinedModifierFlags(statement) & ts.ModifierFlags.Export) {
        return statement.name.text;
    }

    return undefined;
}
