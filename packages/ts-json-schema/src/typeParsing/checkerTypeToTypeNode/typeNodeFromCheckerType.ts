import { ts } from 'ts-json-schema-generator';
import { hasInvalidTypeNode, isFullBooleanLiteralUnion } from './checkerTypeHelpers.js';
import { primitiveTypeNodeFromCheckerType } from './primitiveTypeNodeFromCheckerType.js';
import { typeNodeFromCheckerProperties } from './typeNodeFromCheckerProperties.js';
import { typeNodeFromNamedCheckerType } from './typeNodeFromNamedCheckerType.js';

// eslint-disable-next-line sonarjs/cognitive-complexity
export function typeNodeFromCheckerType(
    type: ts.Type,
    hintNode: ts.Node,
    typeChecker: ts.TypeChecker,
    allowTypeToTypeNodeFallback = true
): ts.TypeNode | undefined {
    const primitive = primitiveTypeNodeFromCheckerType(type);

    if (primitive) {
        return primitive;
    }

    if (type.flags & ts.TypeFlags.Union) {
        const members = (type as ts.UnionType).types.filter(
            (member) =>
                !(member.flags & ts.TypeFlags.Undefined) && !(member.flags & ts.TypeFlags.Null)
        );

        if (members.length === 1) {
            return typeNodeFromCheckerType(
                members[0],
                hintNode,
                typeChecker,
                allowTypeToTypeNodeFallback
            );
        }

        if (isFullBooleanLiteralUnion(members)) {
            return ts.factory.createKeywordTypeNode(ts.SyntaxKind.BooleanKeyword);
        }

        const memberNodes = members
            .map((member) => typeNodeFromCheckerType(member, hintNode, typeChecker, false))
            .filter((member): member is ts.TypeNode => member !== undefined);

        if (memberNodes.length !== members.length) {
            return undefined;
        }

        return memberNodes.length > 1
            ? ts.factory.createUnionTypeNode(memberNodes)
            : memberNodes[0];
    }

    const namedReference = typeNodeFromNamedCheckerType(type, hintNode, typeChecker);

    if (namedReference) {
        return namedReference;
    }

    if (type.flags & ts.TypeFlags.Intersection) {
        const fromProperties = typeNodeFromCheckerProperties(type, hintNode, typeChecker);

        if (fromProperties) {
            return fromProperties;
        }

        const members = (type as ts.IntersectionType).types
            .map((member) => typeNodeFromCheckerType(member, hintNode, typeChecker))
            .filter((member): member is ts.TypeNode => member !== undefined);

        if (members.length > 0) {
            return ts.factory.createIntersectionTypeNode(members);
        }

        return undefined;
    }

    if (typeChecker.isArrayType(type)) {
        const elementType = (type as ts.TypeReference).typeArguments?.[0];

        if (!elementType) {
            return undefined;
        }

        const elementTypeNode =
            typeNodeFromNamedCheckerType(elementType, hintNode, typeChecker) ??
            typeNodeFromCheckerType(elementType, hintNode, typeChecker, true);

        if (!elementTypeNode) {
            return undefined;
        }

        return ts.factory.createArrayTypeNode(elementTypeNode);
    }

    if (type.flags & ts.TypeFlags.Object && typeChecker.getPropertiesOfType(type).length > 0) {
        const fromProperties = typeNodeFromCheckerProperties(type, hintNode, typeChecker);

        if (fromProperties) {
            return fromProperties;
        }
    }

    const nodeBuilderFlags = ts.NodeBuilderFlags.NoTruncation | ts.NodeBuilderFlags.InTypeAlias;
    if (!allowTypeToTypeNodeFallback) {
        return undefined;
    }

    const typeNode = typeChecker.typeToTypeNode(type, hintNode, nodeBuilderFlags);

    if (typeNode && !hasInvalidTypeNode(typeNode)) {
        return typeNode;
    }

    return undefined;
}
