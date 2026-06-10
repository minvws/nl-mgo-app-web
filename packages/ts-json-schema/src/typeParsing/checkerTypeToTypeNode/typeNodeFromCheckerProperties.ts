import { ts } from 'ts-json-schema-generator';
import { stripUndefinedFromType } from './checkerTypeHelpers.js';
import { typeNodeFromCheckerType } from './typeNodeFromCheckerType.js';

export function typeNodeFromCheckerProperties(
    type: ts.Type,
    hintNode: ts.Node,
    typeChecker: ts.TypeChecker
): ts.TypeNode | undefined {
    const properties = typeChecker.getPropertiesOfType(type);

    if (properties.length === 0) {
        return undefined;
    }

    const members: ts.TypeElement[] = [];

    for (const property of properties) {
        const propertyType = typeChecker.getTypeOfSymbolAtLocation(property, hintNode);
        const { type: resolvedPropertyType, includesUndefined } =
            stripUndefinedFromType(propertyType);
        const propertyTypeNode = typeNodeFromCheckerType(
            resolvedPropertyType,
            hintNode,
            typeChecker,
            true
        );

        if (!propertyTypeNode) {
            continue;
        }

        const optional = Boolean(property.flags & ts.SymbolFlags.Optional) || includesUndefined;

        members.push(
            ts.factory.createPropertySignature(
                undefined,
                property.name,
                optional ? ts.factory.createToken(ts.SyntaxKind.QuestionToken) : undefined,
                propertyTypeNode
            )
        );
    }

    if (members.length === 0) {
        return undefined;
    }

    return ts.factory.createTypeLiteralNode(members);
}
