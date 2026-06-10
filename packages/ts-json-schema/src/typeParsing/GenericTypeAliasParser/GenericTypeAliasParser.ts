/* eslint-disable @typescript-eslint/no-explicit-any */

import {
    ts,
    type BaseType,
    type ChainNodeParser,
    type SubNodeParser,
} from 'ts-json-schema-generator';
import { createDefinitionFromTypeNode } from '../createDefinitionFromTypeNode/createDefinitionFromTypeNode.js';
import {
    getAliasSymbol,
    referencesAliasSymbol,
    reentersExpandingAlias,
} from '../typeCheckerSymbols/typeCheckerSymbols.js';
import { createTypeFromCheckerResolution } from './createTypeFromCheckerResolution.js';
import { expandInstantiatedAliasReferences } from './expandInstantiatedAliasReferences.js';
import { createGenericTypeAliasParserContext } from './genericTypeAliasParserContext.js';
import { resolveStructuralTypeNode } from './resolveStructuralTypeNode.js';
import { isReturnTypeAlias, isUnsupportedUtilityTypeAlias } from './utilityTypeAliases.js';

/**
 * Attempts to parse generic type aliases.
 * E.g. Nullable<T> or ReturnType<T>.
 * It replaces the type value with the type value from the type checker.
 * @see: https://github.com/vega/ts-json-schema-generator?tab=readme-ov-file#custom-parsing
 * @see: https://github.com/vega/ts-json-schema-generator/issues/1887
 */
export class GenericTypeAliasParser implements SubNodeParser {
    private readonly expandingAliases = new Set<ts.Symbol>();

    constructor(
        private readonly program: ts.Program,
        private readonly chainNodeParser: ChainNodeParser
    ) {}

    supportsNode(node: ts.Node): boolean {
        if (node.kind !== ts.SyntaxKind.TypeAliasDeclaration) {
            return false;
        }

        const aliasDeclaration = node as ts.TypeAliasDeclaration;
        const aliasType = aliasDeclaration.type;

        if (!ts.isTypeReferenceNode(aliasType) || !aliasType.typeArguments?.length) {
            return false;
        }

        const typeChecker = this.program.getTypeChecker();

        if (isReturnTypeAlias(aliasDeclaration, typeChecker)) {
            return true;
        }

        return !isUnsupportedUtilityTypeAlias(aliasDeclaration, typeChecker);
    }

    createType(node: ts.TypeAliasDeclaration): BaseType {
        const ctx = createGenericTypeAliasParserContext(
            this.program,
            this.chainNodeParser,
            this.expandingAliases
        );

        if (isReturnTypeAlias(node, ctx.typeChecker)) {
            return createTypeFromCheckerResolution(ctx, node);
        }

        const name = node.name.escapedText as string;
        const aliasSymbol = getAliasSymbol(node, ctx.typeChecker);

        if (aliasSymbol && this.expandingAliases.has(aliasSymbol)) {
            return createDefinitionFromTypeNode(ctx, name, node.type);
        }

        if (aliasSymbol) {
            this.expandingAliases.add(aliasSymbol);
        }

        try {
            const resolvedType = ctx.typeChecker.getTypeAtLocation(node);

            const typeNode =
                (resolvedType as any).node ??
                ctx.typeChecker.typeToTypeNode(
                    resolvedType,
                    node,
                    ts.NodeBuilderFlags.NoTruncation
                );

            const useSourceType =
                !typeNode ||
                reentersExpandingAlias(typeNode, this.expandingAliases, ctx.typeChecker) ||
                referencesAliasSymbol(typeNode, aliasSymbol, ctx.typeChecker);

            const sourceNode = useSourceType ? node.type : typeNode;
            const structuralBase = resolveStructuralTypeNode(ctx, sourceNode, node, aliasSymbol);
            const typeNodeToParse = expandInstantiatedAliasReferences(
                ctx,
                structuralBase,
                node,
                aliasSymbol
            );

            return createDefinitionFromTypeNode(ctx, name, typeNodeToParse);
        } finally {
            if (aliasSymbol) {
                this.expandingAliases.delete(aliasSymbol);
            }
        }
    }
}
