import { cloneDeep } from 'lodash-es';
import { SchemaWithDefinitions } from '../../schemaTypes.js';
import { collectReferencedDefinitionNames } from '../../shared/definitionRefs/definitionRefs.js';

export interface PruneUnreferencedDefinitionsOptions {
    rootDefinitionNames: ReadonlySet<string>;
}

/**
 * Removes definition entries that are neither exported roots nor referenced via $ref.
 * Generator stubs such as MgoElementMeta_Of_* stay when inlined but are dropped here.
 */
export function pruneUnreferencedDefinitions(
    schema: SchemaWithDefinitions,
    options: PruneUnreferencedDefinitionsOptions
): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    const definitions = schemaClone.definitions;
    const referenced = collectReferencedDefinitionNames(schemaClone);
    const keep = new Set<string>();

    for (const name of options.rootDefinitionNames) {
        if (name in definitions) {
            keep.add(name);
        }
    }

    for (const name of referenced) {
        if (name in definitions) {
            keep.add(name);
        }
    }

    for (const name of Object.keys(definitions)) {
        if (!keep.has(name)) {
            delete definitions[name];
        }
    }

    return schemaClone;
}
