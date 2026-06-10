import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'url';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

export const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url));

const VITE_SERVER_HOST = 'localhost';
const VITE_SERVER_PORT = 8000;

// https://vitejs.dev/config/
export default defineConfig({
    root: __dirname,
    cacheDir: '../../node_modules/.vite/apps/mgo',
    build: {
        outDir: './build',
    },
    plugins: [react({ babel: { plugins: ['macros'] } }), svgr(), tailwindcss()],
    resolve: {
        alias: {
            $: resolvePath('./src'),
            $test: resolvePath('./test'),
        },
    },
    optimizeDeps: {
        esbuildOptions: {
            plugins: [
                {
                    name: 'patch-zod-allow-eval',
                    setup(build) {
                        // zod v4 probes for eval support with `new Function("")` at module init time,
                        // which triggers a CSP violation in the browser console even though it is
                        // wrapped in try/catch. Replace the probe so it short-circuits immediately.
                        build.onLoad(
                            { filter: /zod[/\\]v4[/\\]core[/\\]util\.js$/ },
                            async (args) => {
                                const { readFile } = await import('node:fs/promises');
                                const source = await readFile(args.path, 'utf8');
                                return {
                                    contents: source.replace(
                                        'new F("")',
                                        '(() => { throw new Error() })()'
                                    ),
                                    loader: 'js',
                                };
                            }
                        );
                    },
                },
            ],
        },
    },
    server: {
        host: VITE_SERVER_HOST,
        port: VITE_SERVER_PORT,
        strictPort: true,
        watch: {
            usePolling: true,
        },
        /**
         * We try to use the same headers as the production server in order to catch CSP issues early
         * - Keep these in sync with the /nginx.conf that is used in the docker setup
         * - DO NOT CHANGE THIS WITHOUT CHECKING WITH OPS / DEV TEAM!
         */
        headers: {
            'Permissions-Policy': 'interest-cohort=()',
            'Referrer-Policy': 'same-origin',
            'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
            'X-Content-Type-Options': 'nosniff',
            'X-DNS-Prefetch-Control': 'off',
            'X-Download-Options': 'noopen',
            'X-Frame-Options': 'sameorigin',
            'X-Permitted-Cross-Domain-Policies': 'none',
            'Content-Security-Policy': [
                `frame-ancestors 'none'`,
                `upgrade-insecure-requests`,
                `block-all-mixed-content`,
                `default-src 'none'`,
                `img-src 'self' data:`,
                `object-src 'none'`,
                `font-src 'self'`,
                `media-src 'none'`,
                `frame-src 'none'`,
                // 'data:' to allow internal data fetching for creating blob urls
                `connect-src https://lo-ad.test.mgo.irealisatie.nl https://dvp-proxy.test.mgo.irealisatie.nl ws://${VITE_SERVER_HOST}:* data: https://app-api.test.mgo.irealisatie.nl`,
                `worker-src 'self'`,
                `form-action 'none'`,
                // 'unsafe-inline' DEV ONLY - is needed as the vite development server uses inline scripts
                `script-src 'self' 'unsafe-inline' ${VITE_SERVER_HOST}:*`,
                // 'unsafe-inline' DEV ONLY - is needed as the vite development server uses inline styles
                `style-src 'self' 'unsafe-inline'`,
            ].join('; '),
        },
    },
});
