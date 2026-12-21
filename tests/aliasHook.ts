// Teaches node's loader the `@/` alias and extensionless imports the app uses,
// so a test can import `src/lib/*` and `src/data/index.ts` unchanged.
// registerHooks is Node 22.15+/24; the installed @types/node does not declare it yet.
import * as nodeModule from 'node:module';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

type ResolveHook = (specifier: string, context: { parentURL?: string }, nextResolve: (s: string, c?: unknown) => unknown) => unknown;
const { registerHooks } = nodeModule as unknown as { registerHooks: (hooks: { resolve: ResolveHook }) => void };

const root = fileURLToPath(new URL('../', import.meta.url));
const candidates = (base: string) => [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`, base];
const file = (base: string) => candidates(base).find((f) => existsSync(f) && statSync(f).isFile());

registerHooks({
  resolve(specifier, context, nextResolve) {
    // Node's ESM resolver wants the extension on a package subpath; Next's bundler does not.
    if (specifier === 'next/server') return nextResolve('next/server.js', context);
    let base: string | null = null;
    if (specifier.startsWith('@/')) base = `${root}src/${specifier.slice(2)}`;
    else if (specifier.startsWith('.') && context.parentURL && !/\.[a-z]+$/.test(specifier)) {
      base = fileURLToPath(new URL(specifier, context.parentURL));
    }
    const hit = base && file(base);
    return hit ? nextResolve(pathToFileURL(hit).href, context) : nextResolve(specifier, context);
  },
});
