import { ts, type ChainNodeParser } from 'ts-json-schema-generator';
import { type TypeParsingContext } from '../typeParsingContext/typeParsingContext.js';

export interface GenericTypeAliasParserContext extends TypeParsingContext {
    expandingAliases: Set<ts.Symbol>;
}

export function createGenericTypeAliasParserContext(
    program: ts.Program,
    chainNodeParser: ChainNodeParser,
    expandingAliases: Set<ts.Symbol>
): GenericTypeAliasParserContext {
    return {
        program,
        chainNodeParser,
        typeChecker: program.getTypeChecker(),
        expandingAliases,
    };
}
