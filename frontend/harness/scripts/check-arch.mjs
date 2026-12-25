import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve('src');
const errors = [];
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const posix = (p) => p.replaceAll('\\', '/');
const layer = { shared: 0, features: 1, pages: 2, app: 3 };

for (const file of walk(root).filter((f) => /\.tsx?$/.test(f))) {
  const path = posix(relative(root, file));
  const code = readFileSync(file, 'utf8');
  const [from, slice] = path.split('/');
  const fail = (msg) => errors.push(`src/${path}: ${msg}`);
  const lines = code.split('\n').length;

  if (lines > (path.includes('/data/') ? 200 : 150)) fail(`${lines} líneas, divide el archivo`);
  if (/\/(utils|helpers|types)\.tsx?$/.test(path)) fail('nombre cajón de sastre');
  if (/@ts-(ignore|nocheck|expect-error)/.test(code)) fail('supresión de TypeScript');

  for (const [, spec] of code.matchAll(/(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g)) {
    if (!spec.startsWith('.') && !spec.startsWith('@/')) continue;
    const abs = spec.startsWith('@/') ? join(root, spec.slice(2)) : resolve(dirname(file), spec);
    const [to, other, ...rest] = posix(relative(root, abs)).split('/');
    const sameSlice = from === 'features' && to === 'features' && slice === other;
    if (sameSlice) continue;
    if (from in layer && to in layer && layer[to] > layer[from]) fail(`capa inválida → ${spec}`);
    if (to === 'features' && from === 'features') fail(`una feature importa otra → ${spec}`);
    if (to === 'features' && rest.length > 0 && rest.join('/') !== 'index') fail(`usa @/features/${other}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('arch ok');
