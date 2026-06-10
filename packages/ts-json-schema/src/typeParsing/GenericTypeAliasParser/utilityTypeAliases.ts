import { ts } from 'ts-json-schema-generator';
import { getTypeReferenceSymbol } from '../typeCheckerSymbols/typeCheckerSymbols.js';

export const unsupportedRhsTypeNames = new Set([
    'PrimitiveValueType',
    'Extract',
    'Omit',
    'Pick',
    'Partial',
    'Required',
    'Readonly',
    'Record',
    'NonNullable',
    'Parameters',
    'ConstructorParameters',
    'InstanceType',
    'Exclude',
    'Awaited',
    'DeepReplaceType',
]);

export function isReturnTypeAlias(
    aliasDeclaration: ts.TypeAliasDeclaration,
    typeChecker: ts.TypeChecker
): boolean {
    const aliasType = aliasDeclaration.type;

    if (!ts.isTypeReferenceNode(aliasType) || !aliasType.typeArguments?.length) {
        return false;
    }

    const symbol = typeChecker.getSymbolAtLocation(aliasType.typeName);

    return symbol?.getName() === 'ReturnType';
}

export function isNamedUtilityTypeAlias(aliasDeclaration: ts.TypeAliasDeclaration): boolean {
    return unsupportedRhsTypeNames.has(aliasDeclaration.name.text);
}

/**
 * Utility and conditional aliases use the default parser. Custom expansion is
 * only for ReturnType resource types and project config generics.
 */
export function isUnsupportedUtilityTypeAlias(
    aliasDeclaration: ts.TypeAliasDeclaration,
    typeChecker: ts.TypeChecker
): boolean {
    const aliasType = aliasDeclaration.type;

    if (!ts.isTypeReferenceNode(aliasType)) {
        return false;
    }

    const symbol = typeChecker.getSymbolAtLocation(aliasType.typeName);

    return unsupportedRhsTypeNames.has(symbol?.getName() ?? '');
}

export function isInstantiatedTypeAliasReference(
    node: ts.TypeReferenceNode,
    typeChecker: ts.TypeChecker
): boolean {
    if (!node.typeArguments?.length) {
        return false;
    }

    const symbol = getTypeReferenceSymbol(node, typeChecker);
    const declaration = symbol?.declarations?.[0];

    return Boolean(declaration && ts.isTypeAliasDeclaration(declaration));
}

/**
 * Mapped utility types such as Partial<T> are often represented by the checker as a
 * plain object type with aliasSymbol "Partial" and no typeArguments. Expand from
 * properties so nested uses (e.g. instances: Partial<Instance>[]) keep their shape.
 */
export function isFlattenedUtilityAliasType(
    aliasDeclaration: ts.TypeAliasDeclaration,
    type: ts.Type,
    typeChecker: ts.TypeChecker
): boolean {
    const flattenedUtilityAliases = new Set(['Partial', 'Required', 'Readonly']);

    if (!flattenedUtilityAliases.has(aliasDeclaration.name.text)) {
        return false;
    }

    return typeChecker.getPropertiesOfType(type).length > 0;
}
