import { ts } from 'ts-json-schema-generator';
import {
    isFlattenedUtilityAliasType,
    isNamedUtilityTypeAlias,
    isUnsupportedUtilityTypeAlias,
} from '../GenericTypeAliasParser/utilityTypeAliases.js';
import { primitiveTypeNodeFromCheckerType } from './primitiveTypeNodeFromCheckerType.js';
import { typeNodeFromCheckerProperties } from './typeNodeFromCheckerProperties.js';
import { typeNodeFromCheckerType } from './typeNodeFromCheckerType.js';

/**
 * Maps instantiated aliases such as `MgoCode<T> = PrimitiveValueType<'code', T>` to a
 * reference that only passes the value type parameter, not fixed RHS arguments.
 */
export function createTypeReferenceForInstantiatedPrimitiveAlias(
    type: ts.Type,
    aliasDeclaration: ts.TypeAliasDeclaration,
    hintNode: ts.Node,
    typeChecker: ts.TypeChecker
): ts.TypeNode | undefined {
    const typeParameterCount = aliasDeclaration.typeParameters?.length ?? 0;

    if (typeParameterCount === 0) {
        return createTypeReferenceFromAliasType(type, aliasDeclaration, hintNode, typeChecker);
    }

    const checkerTypeArguments =
        (type as ts.TypeReference).typeArguments ?? type.aliasTypeArguments;

    if (!checkerTypeArguments?.length) {
        return undefined;
    }

    const mappedArguments = checkerTypeArguments
        .slice(-typeParameterCount)
        .map((typeArgument) => typeNodeFromCheckerType(typeArgument, hintNode, typeChecker))
        .filter((typeArgument): typeArgument is ts.TypeNode => typeArgument !== undefined);

    if (mappedArguments.length !== typeParameterCount) {
        return undefined;
    }

    return ts.factory.createTypeReferenceNode(aliasDeclaration.name, mappedArguments);
}

export function createTypeReferenceFromAliasType(
    type: ts.Type,
    declaration: ts.TypeAliasDeclaration | ts.InterfaceDeclaration,
    hintNode: ts.Node,
    typeChecker: ts.TypeChecker,
    typeName: ts.EntityName = declaration.name
): ts.TypeNode | undefined {
    const hasTypeParameters = Boolean(
        (ts.isTypeAliasDeclaration(declaration) || ts.isInterfaceDeclaration(declaration)) &&
        declaration.typeParameters?.length
    );
    const checkerTypeArguments = hasTypeParameters
        ? ((type as ts.TypeReference).typeArguments ?? type.aliasTypeArguments)
        : undefined;
    const typeArguments = checkerTypeArguments
        ?.map((typeArgument) => typeNodeFromCheckerType(typeArgument, hintNode, typeChecker))
        .filter((typeArgument): typeArgument is ts.TypeNode => typeArgument !== undefined);

    if (checkerTypeArguments?.length && typeArguments?.length !== checkerTypeArguments.length) {
        return undefined;
    }

    return ts.factory.createTypeReferenceNode(
        typeName,
        typeArguments?.length ? typeArguments : undefined
    );
}

// eslint-disable-next-line sonarjs/cognitive-complexity
export function typeNodeFromNamedCheckerType(
    type: ts.Type,
    hintNode: ts.Node,
    typeChecker: ts.TypeChecker
): ts.TypeNode | undefined {
    if (type.aliasSymbol) {
        const aliasDeclaration = type.aliasSymbol.declarations?.[0];

        if (aliasDeclaration && ts.isTypeAliasDeclaration(aliasDeclaration)) {
            const checkerTypeArguments = (type as ts.TypeReference).typeArguments;
            const isGenericTypeAlias = Boolean(aliasDeclaration.typeParameters?.length);
            const isInstantiatedAlias =
                Boolean(checkerTypeArguments?.length) ||
                (isGenericTypeAlias && Boolean(type.flags & ts.TypeFlags.Intersection)) ||
                isFlattenedUtilityAliasType(aliasDeclaration, type, typeChecker);
            const expandsFromCheckerProperties =
                isInstantiatedAlias && isUnsupportedUtilityTypeAlias(aliasDeclaration, typeChecker);

            if (expandsFromCheckerProperties) {
                const reference = createTypeReferenceForInstantiatedPrimitiveAlias(
                    type,
                    aliasDeclaration,
                    hintNode,
                    typeChecker
                );

                if (reference) {
                    return reference;
                }
            }

            if (!isNamedUtilityTypeAlias(aliasDeclaration)) {
                const reference = createTypeReferenceFromAliasType(
                    type,
                    aliasDeclaration,
                    hintNode,
                    typeChecker
                );

                if (reference) {
                    return reference;
                }
            }

            if (isInstantiatedAlias) {
                const expanded = typeNodeFromCheckerProperties(type, hintNode, typeChecker);

                if (expanded) {
                    return expanded;
                }
            }

            if (!isUnsupportedUtilityTypeAlias(aliasDeclaration, typeChecker)) {
                return createTypeReferenceFromAliasType(
                    type,
                    aliasDeclaration,
                    hintNode,
                    typeChecker
                );
            }
        }
    }

    if (!(type.flags & ts.TypeFlags.Object) || !type.symbol) {
        return undefined;
    }

    const declaration = type.symbol.declarations?.[0];

    if (!declaration) {
        return undefined;
    }

    if (
        ts.isTypeAliasDeclaration(declaration) &&
        isUnsupportedUtilityTypeAlias(declaration, typeChecker)
    ) {
        const primitive = primitiveTypeNodeFromCheckerType(type);

        if (primitive) {
            return primitive;
        }

        const fromProperties = typeNodeFromCheckerProperties(type, hintNode, typeChecker);

        if (fromProperties) {
            return fromProperties;
        }

        return undefined;
    }

    if (ts.isTypeAliasDeclaration(declaration) || ts.isInterfaceDeclaration(declaration)) {
        return createTypeReferenceFromAliasType(type, declaration, hintNode, typeChecker);
    }

    return undefined;
}
