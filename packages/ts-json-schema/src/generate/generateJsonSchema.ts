import { consoleLogger, type Logger } from '@minvws/mgo-logging';
import assert from 'node:assert';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
    DEFAULT_CONFIG,
    SchemaGenerator,
    SubNodeParser,
    createFormatter,
    createParser,
    createProgram,
    type ChainNodeParser,
    type CompletedConfig,
} from 'ts-json-schema-generator';
import { collectExportedTypeNames } from './collectExportedTypeNames/collectExportedTypeNames.js';
import { GenericTypeAliasParser } from '../typeParsing/index.js';
import { runPostProcessPipeline } from '../pipeline/runPostProcessPipeline.js';
import { SchemaWithDefinitions } from '../schemaTypes.js';

export interface GenerateJsonSchemaOptions {
    tsConfig: string;
    sourceFile: string;
    logger?: Logger;
}

export function generateJsonSchema(options: GenerateJsonSchemaOptions): SchemaWithDefinitions {
    const { tsConfig, sourceFile, logger = consoleLogger } = options;

    assert(existsSync(tsConfig), `TS config file does not exist: ${tsConfig}`);
    assert(existsSync(sourceFile), `Source file does not exist: ${sourceFile}`);

    const config: CompletedConfig = {
        ...DEFAULT_CONFIG,
        path: sourceFile,
        tsconfig: tsConfig,
        type: '*',
        functions: 'hide',
        jsDoc: 'none',
    };

    const program = createProgram(config);
    const parser = createParser(program, config, (prs) => {
        const chainNodeParser = prs as ChainNodeParser;
        prs.addNodeParser(new GenericTypeAliasParser(program, chainNodeParser) as SubNodeParser);
    });

    const formatter = createFormatter(config);
    const generator = new SchemaGenerator(program, parser, formatter, config);

    logger.info(`generating JSON Schema from from: ${sourceFile}`);
    const schema = generator.createSchema(config.type);

    if (typeof schema.definitions !== 'object') {
        throw new Error('No definitions found');
    }

    /**
     * Function declarations are registered as an "UnknownType" under a wildcard key (*).
     * They are not used and some converters do not support them, so they need to be removed.
     */
    delete schema.definitions['*'];

    const exportedRoots = collectExportedTypeNames(program, resolve(sourceFile));

    return runPostProcessPipeline(schema as SchemaWithDefinitions, { exportedRoots });
}
