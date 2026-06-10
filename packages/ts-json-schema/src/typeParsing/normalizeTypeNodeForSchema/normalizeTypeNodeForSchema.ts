import { ts } from 'ts-json-schema-generator';

/**
 * typeToTypeNode can emit qualified references (e.g. parse.MgoString) and unions
 * with undefined that ts-json-schema-generator cannot parse.
 */
export function normalizeTypeNodeForSchema(typeNode: ts.TypeNode): ts.TypeNode {
    const visit = (node: ts.TypeNode): ts.TypeNode => {
        if (ts.isUnionTypeNode(node)) {
            const members = node.types
                .map((member) => visit(member))
                .filter(
                    (member) =>
                        member.kind !== ts.SyntaxKind.UndefinedKeyword &&
                        member.kind !== ts.SyntaxKind.NullKeyword
                );

            if (members.length === 0) {
                return ts.factory.createKeywordTypeNode(ts.SyntaxKind.UndefinedKeyword);
            }

            if (members.length === 1) {
                return members[0];
            }

            return ts.factory.createUnionTypeNode(members);
        }

        if (ts.isTypeReferenceNode(node) && ts.isQualifiedName(node.typeName)) {
            return ts.factory.createTypeReferenceNode(node.typeName.right, node.typeArguments);
        }

        return ts.visitEachChild(
            node,
            (child) => visit(child as ts.TypeNode),
            undefined
        ) as ts.TypeNode;
    };

    return visit(typeNode);
}
