import { AliasType, DefinitionType, ReferenceType, type BaseType } from 'ts-json-schema-generator';

export function unwrapStructuralType(type: BaseType): BaseType {
    if (type instanceof DefinitionType) {
        return unwrapStructuralType(type.getType());
    }

    if (type instanceof AliasType) {
        return unwrapStructuralType(type.getType());
    }

    if (type instanceof ReferenceType && type.hasType()) {
        return unwrapStructuralType(type.getType());
    }

    return type;
}
