import { resolve } from 'node:path';
import ts from 'typescript';

export function getSourceFile(
    program: ts.Program,
    sourceFilePath: string
): ts.SourceFile | undefined {
    return program.getSourceFile(sourceFilePath) ?? program.getSourceFile(resolve(sourceFilePath));
}
