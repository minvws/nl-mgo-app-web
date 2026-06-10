import { deduplicateNonExportedDefinitions } from '../postProcess/deduplicateNonExportedDefinitions/deduplicateNonExportedDefinitions.js';
import { inlinePrimitiveDefinitions } from '../postProcess/inlinePrimitiveDefinitions/inlinePrimitiveDefinitions.js';
import { inlineRefOnlyDefinitions } from '../postProcess/inlineRefOnlyDefinitions/inlineRefOnlyDefinitions.js';
import { normalizeRefs } from '../postProcess/normalizeRefs/normalizeRefs.js';
import { pruneUnreferencedDefinitions } from '../postProcess/pruneUnreferencedDefinitions/pruneUnreferencedDefinitions.js';
import { renameAnonymousDefinitions } from '../postProcess/renameAnonymousDefinitions/renameAnonymousDefinitions.js';
import { simplifyBooleanSchemas } from '../postProcess/simplifyBooleanSchemas/simplifyBooleanSchemas.js';
import { sortSchemaAlphabetically } from '../postProcess/sortSchemaAlphabetically/sortSchemaAlphabetically.js';
import { widenStringLiteralUnionEnums } from '../postProcess/widenStringLiteralUnionEnums/widenStringLiteralUnionEnums.js';
import { SchemaWithDefinitions } from '../schemaTypes.js';

export interface PostProcessContext {
    exportedRoots: ReadonlySet<string>;
}

export function runPostProcessPipeline(
    schema: SchemaWithDefinitions,
    context: PostProcessContext
): SchemaWithDefinitions {
    const { exportedRoots } = context;
    const rootOptions = { rootDefinitionNames: exportedRoots };

    const normalizedSchema = normalizeRefs(schema);
    const simplifiedSchema = simplifyBooleanSchemas(inlinePrimitiveDefinitions(normalizedSchema));
    const widenedSchema = widenStringLiteralUnionEnums(simplifiedSchema);
    const prunedAfterWiden = pruneUnreferencedDefinitions(widenedSchema, rootOptions);
    const inlinedBeforeDedupe = inlineRefOnlyDefinitions(prunedAfterWiden, rootOptions);
    const deduplicatedSchema = deduplicateNonExportedDefinitions(inlinedBeforeDedupe, rootOptions);
    const renamedSchema = renameAnonymousDefinitions(deduplicatedSchema, rootOptions);
    const inlinedSchema = inlineRefOnlyDefinitions(renamedSchema, rootOptions);
    const prunedSchema = pruneUnreferencedDefinitions(inlinedSchema, rootOptions);

    return sortSchemaAlphabetically(prunedSchema);
}
