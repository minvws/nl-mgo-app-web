import { Context, DefinitionType, ts } from 'ts-json-schema-generator';
import { normalizeTypeNodeForSchema } from '../normalizeTypeNodeForSchema/normalizeTypeNodeForSchema.js';
import { type TypeParsingContext } from '../typeParsingContext/typeParsingContext.js';
import { unwrapStructuralType } from '../unwrapStructuralType/unwrapStructuralType.js';

export function createDefinitionFromTypeNode(
    ctx: TypeParsingContext,
    name: string,
    typeNode: ts.TypeNode
): DefinitionType {
    const normalizedTypeNode = normalizeTypeNodeForSchema(typeNode);
    const jsonType = ctx.chainNodeParser.createType(normalizedTypeNode, new Context());
    return new DefinitionType(name, unwrapStructuralType(jsonType));
}
