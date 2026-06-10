import { JSONSchema7Definition, SchemaWithDefinitions } from '../../../schemaTypes.js';
import { definitionNameFromRef } from '../../../shared/definitionRefs/definitionRefs.js';
import { isAnonymousGeneratorDefinitionName } from '../isAnonymousGeneratorDefinitionName/isAnonymousGeneratorDefinitionName.js';

export interface DefinitionReferrer {
    parentDefinition: string;
    propertyPath: string[];
}

export function collectAnonymousDefinitionReferrers(
    schema: SchemaWithDefinitions,
    rootDefinitionNames: ReadonlySet<string>
): Map<string, DefinitionReferrer[]> {
    const referrers = new Map<string, DefinitionReferrer[]>();

    for (const rootDefinitionName of rootDefinitionNames) {
        if (!(rootDefinitionName in schema.definitions)) {
            continue;
        }

        const rootDefinition = schema.definitions[rootDefinitionName];

        if (rootDefinition) {
            walkSchemaNode(rootDefinition, rootDefinitionName, [], referrers);
        }
    }

    return referrers;
}

// eslint-disable-next-line sonarjs/cognitive-complexity
function walkSchemaNode(
    node: JSONSchema7Definition,
    parentDefinition: string,
    propertyPath: string[],
    referrers: Map<string, DefinitionReferrer[]>
): void {
    if (!node) {
        return;
    }

    if (Array.isArray(node)) {
        for (const item of node) {
            walkSchemaNode(item, parentDefinition, propertyPath, referrers);
        }

        return;
    }

    if (typeof node !== 'object') {
        return;
    }

    if (typeof node.$ref === 'string') {
        const targetName = definitionNameFromRef(node.$ref);

        if (targetName && isAnonymousGeneratorDefinitionName(targetName)) {
            addReferrer(referrers, targetName, { parentDefinition, propertyPath });
        }

        return;
    }

    if (node.properties) {
        for (const [propertyName, propertySchema] of Object.entries(node.properties)) {
            walkSchemaNode(
                propertySchema,
                parentDefinition,
                [...propertyPath, propertyName],
                referrers
            );
        }
    }

    if (node.items) {
        const items = Array.isArray(node.items) ? node.items : [node.items];

        for (const item of items) {
            walkSchemaNode(item, parentDefinition, propertyPath, referrers);
        }
    }

    for (const key of ['anyOf', 'allOf', 'oneOf'] as const) {
        const variants = node[key];

        if (Array.isArray(variants)) {
            for (const variant of variants) {
                walkSchemaNode(variant, parentDefinition, propertyPath, referrers);
            }
        }
    }
}

function addReferrer(
    referrers: Map<string, DefinitionReferrer[]>,
    targetName: string,
    referrer: DefinitionReferrer
): void {
    const existing = referrers.get(targetName) ?? [];
    const duplicate = existing.some(
        (entry) =>
            entry.parentDefinition === referrer.parentDefinition &&
            entry.propertyPath.join('.') === referrer.propertyPath.join('.')
    );

    if (!duplicate) {
        existing.push(referrer);
        referrers.set(targetName, existing);
    }
}

export function referrerSortKey(referrer: DefinitionReferrer): string {
    return `${referrer.parentDefinition}.${referrer.propertyPath.join('.')}`;
}

export function definitionNameFromReferrers(referrers: DefinitionReferrer[]): string {
    const [primary] = [...referrers].sort((left, right) =>
        referrerSortKey(left).localeCompare(referrerSortKey(right))
    );

    return `${primary.parentDefinition}_${primary.propertyPath.join('_')}`;
}

export function disambiguateDefinitionName(
    baseName: string,
    usedNames: ReadonlySet<string>
): string {
    if (!usedNames.has(baseName)) {
        return baseName;
    }

    let suffix = 2;

    while (usedNames.has(`${baseName}_${suffix}`)) {
        suffix += 1;
    }

    return `${baseName}_${suffix}`;
}
