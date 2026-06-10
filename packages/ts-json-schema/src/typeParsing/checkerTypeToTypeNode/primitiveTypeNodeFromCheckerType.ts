import { ts } from 'ts-json-schema-generator';
import { isFullBooleanLiteralUnion } from './checkerTypeHelpers.js';

// eslint-disable-next-line sonarjs/cognitive-complexity
export function primitiveTypeNodeFromCheckerType(type: ts.Type): ts.TypeNode | undefined {
    if (type.flags & ts.TypeFlags.Union) {
        const members = (type as ts.UnionType).types.filter(
            (member) =>
                !(member.flags & ts.TypeFlags.Undefined) && !(member.flags & ts.TypeFlags.Null)
        );

        if (members.length === 1) {
            return primitiveTypeNodeFromCheckerType(members[0]);
        }

        if (isFullBooleanLiteralUnion(members)) {
            return ts.factory.createKeywordTypeNode(ts.SyntaxKind.BooleanKeyword);
        }

        return undefined;
    }

    if (type.flags & ts.TypeFlags.TemplateLiteral) {
        return ts.factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword);
    }

    if (type.flags & ts.TypeFlags.StringLiteral) {
        return ts.factory.createLiteralTypeNode(
            ts.factory.createStringLiteral((type as ts.StringLiteralType).value, true)
        );
    }

    if (type.flags & ts.TypeFlags.String) {
        return ts.factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword);
    }

    if (type.flags & ts.TypeFlags.NumberLiteral) {
        return ts.factory.createLiteralTypeNode(
            ts.factory.createNumericLiteral(String((type as ts.NumberLiteralType).value))
        );
    }

    if (type.flags & ts.TypeFlags.Number) {
        return ts.factory.createKeywordTypeNode(ts.SyntaxKind.NumberKeyword);
    }

    if (type.flags & ts.TypeFlags.BooleanLiteral) {
        const intrinsicName = (type as ts.Type & { intrinsicName?: 'true' | 'false' })
            .intrinsicName;

        return ts.factory.createLiteralTypeNode(
            intrinsicName === 'true' ? ts.factory.createTrue() : ts.factory.createFalse()
        );
    }

    if (type.flags & ts.TypeFlags.Boolean) {
        return ts.factory.createKeywordTypeNode(ts.SyntaxKind.BooleanKeyword);
    }

    return undefined;
}
