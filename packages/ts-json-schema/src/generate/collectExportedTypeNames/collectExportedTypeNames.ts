import ts from 'typescript';
import { getDirectExportTypeName } from './getDirectExportTypeName/getDirectExportTypeName.js';
import { getExportDeclarationTypeNames } from './getExportDeclarationTypeNames/getExportDeclarationTypeNames.js';
import { getSourceFile } from './getSourceFile/getSourceFile.js';

export function collectExportedTypeNames(program: ts.Program, sourceFilePath: string): Set<string> {
    const sourceFile = getSourceFile(program, sourceFilePath);

    if (!sourceFile) {
        return new Set();
    }

    const checker = program.getTypeChecker();
    const names = new Set<string>();

    for (const statement of sourceFile.statements) {
        const directExportTypeName = getDirectExportTypeName(statement);

        if (directExportTypeName) {
            names.add(directExportTypeName);
        }

        if (ts.isExportDeclaration(statement)) {
            const exportDeclarationTypeNames = getExportDeclarationTypeNames(statement, checker);

            for (const exportTypeName of exportDeclarationTypeNames) {
                names.add(exportTypeName);
            }
        }
    }

    return names;
}
