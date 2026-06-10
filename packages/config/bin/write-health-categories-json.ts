import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { healthCategoriesConfig } from '../src/health-categories.js';

async function main() {
    const build = resolve(process.cwd(), 'build');

    await mkdir(build, { recursive: true });
    await writeFile(
        resolve(build, 'health-categories.json'),
        `${JSON.stringify(healthCategoriesConfig, null, 4)}\n`,
        'utf-8'
    );
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
