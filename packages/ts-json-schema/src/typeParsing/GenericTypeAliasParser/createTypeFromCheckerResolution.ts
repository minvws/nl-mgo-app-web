import { DefinitionType, ts } from 'ts-json-schema-generator';
import { typeNodeFromCheckerProperties } from '../checkerTypeToTypeNode/typeNodeFromCheckerProperties.js';
import { createDefinitionFromTypeNode } from '../createDefinitionFromTypeNode/createDefinitionFromTypeNode.js';
import { type GenericTypeAliasParserContext } from './genericTypeAliasParserContext.js';

/**
 * Resolve ReturnType aliases from the checker. The default parser yields empty
 * schemas when functions are hidden, but the checker still knows the shape.
 */
export function createTypeFromCheckerResolution(
    ctx: GenericTypeAliasParserContext,
    node: ts.TypeAliasDeclaration
): DefinitionType {
    const { typeChecker } = ctx;
    const name = node.name.escapedText as string;
    const resolvedType = typeChecker.getTypeAtLocation(node);
    const typeNode = typeNodeFromCheckerProperties(resolvedType, node, typeChecker);

    if (!typeNode) {
        return createDefinitionFromTypeNode(ctx, name, node.type);
    }

    return createDefinitionFromTypeNode(ctx, name, typeNode);
}
