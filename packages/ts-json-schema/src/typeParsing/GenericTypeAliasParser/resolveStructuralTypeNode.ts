import { ts } from 'ts-json-schema-generator';
import { typeNodeFromCheckerProperties } from '../checkerTypeToTypeNode/typeNodeFromCheckerProperties.js';
import {
    reentersExpandingAlias,
    referencesAliasSymbol,
} from '../typeCheckerSymbols/typeCheckerSymbols.js';
import { type GenericTypeAliasParserContext } from './genericTypeAliasParserContext.js';

/**
 * Build a structural type AST from the checker. For alias RHS references (e.g.
 * Wrapper<typeof options>), resolve at the reference so the result contains
 * concrete property types rather than a self-referential alias name.
 */
export function resolveStructuralTypeNode(
    ctx: GenericTypeAliasParserContext,
    sourceNode: ts.TypeNode,
    hintNode: ts.Node,
    definingAliasSymbol?: ts.Symbol
): ts.TypeNode {
    const { typeChecker } = ctx;
    const resolvedType = typeChecker.getTypeAtLocation(sourceNode);

    if (ts.isTypeReferenceNode(sourceNode) && sourceNode.typeArguments?.length) {
        const fromProperties = typeNodeFromCheckerProperties(resolvedType, hintNode, typeChecker);

        if (fromProperties) {
            return fromProperties;
        }
    }

    const nodeBuilderFlags = ts.NodeBuilderFlags.NoTruncation;
    let structuralNode = typeChecker.typeToTypeNode(resolvedType, hintNode, nodeBuilderFlags);

    if (
        !structuralNode ||
        reentersExpandingAlias(structuralNode, ctx.expandingAliases, typeChecker) ||
        referencesAliasSymbol(structuralNode, definingAliasSymbol, typeChecker)
    ) {
        structuralNode = typeChecker.typeToTypeNode(
            resolvedType,
            hintNode,
            nodeBuilderFlags | ts.NodeBuilderFlags.InTypeAlias
        );
    }

    if (
        !structuralNode ||
        reentersExpandingAlias(structuralNode, ctx.expandingAliases, typeChecker) ||
        referencesAliasSymbol(structuralNode, definingAliasSymbol, typeChecker)
    ) {
        return sourceNode;
    }

    return structuralNode;
}
