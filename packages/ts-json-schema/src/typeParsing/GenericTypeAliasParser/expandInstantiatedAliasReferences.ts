import { ts } from 'ts-json-schema-generator';
import { primitiveTypeNodeFromCheckerType } from '../checkerTypeToTypeNode/primitiveTypeNodeFromCheckerType.js';
import {
    getTypeReferenceSymbol,
    referencesAliasSymbol,
} from '../typeCheckerSymbols/typeCheckerSymbols.js';
import { type GenericTypeAliasParserContext } from './genericTypeAliasParserContext.js';
import { isInstantiatedTypeAliasReference } from './utilityTypeAliases.js';

/**
 * Inline instantiated type-alias references (e.g. ParseVr<"UI">) so property
 * types become primitives instead of separate generic definition stubs.
 */
export function expandInstantiatedAliasReferences(
    ctx: GenericTypeAliasParserContext,
    typeNode: ts.TypeNode,
    hintNode: ts.Node,
    definingAliasSymbol?: ts.Symbol
): ts.TypeNode {
    const { typeChecker, expandingAliases } = ctx;
    const visited = new Set<ts.TypeNode>();

    // eslint-disable-next-line sonarjs/cognitive-complexity
    const visit = (node: ts.TypeNode): ts.TypeNode => {
        if (visited.has(node)) {
            return node;
        }
        visited.add(node);

        if (ts.isIndexedAccessTypeNode(node)) {
            const resolvedAtAccess = typeChecker.getTypeAtLocation(node);
            const primitive = primitiveTypeNodeFromCheckerType(resolvedAtAccess);

            if (primitive) {
                return visit(primitive);
            }

            const inlined = typeChecker.typeToTypeNode(
                resolvedAtAccess,
                hintNode,
                ts.NodeBuilderFlags.NoTruncation
            );

            if (inlined) {
                return visit(inlined);
            }
        }

        if (ts.isTypeReferenceNode(node) && isInstantiatedTypeAliasReference(node, typeChecker)) {
            const referenceSymbol = getTypeReferenceSymbol(node, typeChecker);

            if (referenceSymbol && expandingAliases.has(referenceSymbol)) {
                return node;
            }

            const resolvedAtReference = typeChecker.getTypeAtLocation(node);
            const primitive = primitiveTypeNodeFromCheckerType(resolvedAtReference);

            if (primitive) {
                return visit(primitive);
            }

            const inlined = typeChecker.typeToTypeNode(
                resolvedAtReference,
                hintNode,
                ts.NodeBuilderFlags.NoTruncation
            );

            if (
                inlined &&
                (!definingAliasSymbol ||
                    !referencesAliasSymbol(inlined, definingAliasSymbol, typeChecker))
            ) {
                return visit(inlined);
            }
        }

        return ts.visitEachChild(
            node,
            (child) => visit(child as ts.TypeNode),
            undefined
        ) as ts.TypeNode;
    };

    return visit(typeNode);
}
