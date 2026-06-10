import { ts, type ChainNodeParser } from 'ts-json-schema-generator';

export interface TypeParsingContext {
    program: ts.Program;
    chainNodeParser: ChainNodeParser;
    typeChecker: ts.TypeChecker;
}

export function createTypeParsingContext(
    program: ts.Program,
    chainNodeParser: ChainNodeParser
): TypeParsingContext {
    return {
        program,
        chainNodeParser,
        typeChecker: program.getTypeChecker(),
    };
}
