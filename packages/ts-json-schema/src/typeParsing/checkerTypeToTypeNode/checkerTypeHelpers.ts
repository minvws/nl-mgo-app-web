import { ts } from 'ts-json-schema-generator';

export function stripUndefinedFromType(type: ts.Type): {
    type: ts.Type;
    includesUndefined: boolean;
} {
    if (!(type.flags & ts.TypeFlags.Union)) {
        return { type, includesUndefined: false };
    }

    const members = (type as ts.UnionType).types.filter(
        (member) => !(member.flags & ts.TypeFlags.Undefined) && !(member.flags & ts.TypeFlags.Null)
    );
    const includesUndefined = members.length < (type as ts.UnionType).types.length;

    if (members.length === 1) {
        return { type: members[0], includesUndefined };
    }

    return { type, includesUndefined };
}

export function hasInvalidTypeNode(typeNode: ts.TypeNode): boolean {
    let invalid = false;

    const visit = (node: ts.Node): void => {
        if (invalid) {
            return;
        }

        if (node.kind === ts.SyntaxKind.LastTypeNode) {
            invalid = true;
            return;
        }

        ts.forEachChild(node, visit);
    };

    visit(typeNode);
    return invalid;
}

export function isStringLikeCheckerType(type: ts.Type): boolean {
    return (
        (type.flags & ts.TypeFlags.String) !== 0 ||
        (type.flags & ts.TypeFlags.StringLiteral) !== 0 ||
        (type.flags & ts.TypeFlags.TemplateLiteral) !== 0
    );
}

export function isFullBooleanLiteralUnion(members: ts.Type[]): boolean {
    if (members.length < 2) {
        return false;
    }

    const literals = new Set<'true' | 'false'>();

    for (const member of members) {
        if (!(member.flags & ts.TypeFlags.BooleanLiteral)) {
            return false;
        }

        const intrinsicName = (member as ts.Type & { intrinsicName?: 'true' | 'false' })
            .intrinsicName;

        if (intrinsicName !== 'true' && intrinsicName !== 'false') {
            return false;
        }

        literals.add(intrinsicName);
    }

    return literals.has('true') && literals.has('false');
}
