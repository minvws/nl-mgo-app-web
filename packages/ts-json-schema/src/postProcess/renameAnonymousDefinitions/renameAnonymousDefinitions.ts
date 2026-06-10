import { cloneDeep } from 'lodash-es';
import { SchemaWithDefinitions } from '../../schemaTypes.js';
import { replaceDefinitionRefs } from '../../shared/definitionRefs/definitionRefs.js';
import {
    collectAnonymousDefinitionReferrers,
    definitionNameFromReferrers,
    disambiguateDefinitionName,
} from './collectAnonymousDefinitionReferrers/collectAnonymousDefinitionReferrers.js';
import { isAnonymousGeneratorDefinitionName } from './isAnonymousGeneratorDefinitionName/isAnonymousGeneratorDefinitionName.js';

export interface RenameAnonymousDefinitionsOptions {
    rootDefinitionNames: ReadonlySet<string>;
}

/**
 * Renames generator stubs such as `ExtensionValue_Of_structure_0_123` to stable names
 * derived from the exported root definition and property path that references them.
 */
export function renameAnonymousDefinitions(
    schema: SchemaWithDefinitions,
    options: RenameAnonymousDefinitionsOptions
): SchemaWithDefinitions {
    const schemaClone = cloneDeep(schema);
    const referrers = collectAnonymousDefinitionReferrers(schemaClone, options.rootDefinitionNames);
    const renameMap = new Map<string, string>();
    const usedNames = new Set(Object.keys(schemaClone.definitions));

    for (const [definitionName, definitionReferrers] of referrers.entries()) {
        if (!isAnonymousGeneratorDefinitionName(definitionName)) {
            continue;
        }

        if (options.rootDefinitionNames.has(definitionName)) {
            continue;
        }

        if (definitionReferrers.length === 0) {
            continue;
        }

        const baseName = definitionNameFromReferrers(definitionReferrers);
        const nextName = disambiguateDefinitionName(baseName, usedNames);

        if (nextName === definitionName) {
            continue;
        }

        renameMap.set(definitionName, nextName);
        schemaClone.definitions[nextName] = schemaClone.definitions[definitionName];
        delete schemaClone.definitions[definitionName];
        usedNames.add(nextName);
    }

    replaceDefinitionRefs(schemaClone, renameMap);

    return schemaClone;
}
