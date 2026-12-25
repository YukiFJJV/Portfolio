import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const MAX = Number(process.env.PASO_MAX) || 3;
const COPILOT = process.env.COPILOT_BIN || 'copilot';
const WIN = process.platform === 'win32';
const CHECKS = ['arch', 'typecheck', 'lint', 'test', 'build'];
const PROTECTED =
  /^(\.github\/|harness\/(?!audits\/|estado\.json)|package(-lock)?\.json$|netlify\.toml$|\.prettierrc\.json$|CONTRIBUTING\.md$|[^/]+\.config\.[jt]s$|tsconfig\.json$)/;

const nn = String(process.argv[2] ?? '').padStart(2, '0');
const specName = readdirSync('harness/pasos').find((f) => f.startsWith(`${nn}-`));
if (!/^\d{2}$/.test(nn) || !specName) die(`Uso: npm run paso -- NN (no existe el paso "${nn}")`);

const spec = `harness/pasos/${specName}`;
const file = (ext) => `harness/audits/paso-${nn}.${ext}`;
const STATE = 'harness/estado.json';
const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { done: [] };

function die(msg) {
  console.error(msg);
  process.exit(1);
}

function run(cmd, args, input) {
  // En Windows, npm y copilot son .cmd y necesitan shell; los argumentos no llevan espacios.
  const viaShell = WIN && cmd !== 'git';
  const r = spawnSync(viaShell ? [cmd, ...args].join(' ') : cmd, viaShell ? [] : args, {
    input,
    encoding: 'utf8',
    shell: viaShell,
    maxBuffer: 20 * 1024 * 1024,
    timeout: 20 * 60 * 1000,
  });
  return { ok: r.status === 0, out: r.stdout ?? '', all: `${r.stdout ?? ''}${r.stderr ?? ''}${r.error ?? ''}` };
}

// Cabecera de la spec: "Clave: valor".
const specText = readFileSync(spec, 'utf8');
const meta = (key) => [...specText.matchAll(new RegExp(`^${key}: (.+?)\\r?$`, 'gm'))].map((m) => m[1].trim());
const [branch] = meta('Rama');
const [subject] = meta('Commit');

const readAll = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path).map((n) => readAll(join(path, n))).join('\n')
    : readFileSync(path, 'utf8');

// Datos que solo puede aportar una persona: se comprueban antes de gastar tokens.
function checkRequirements() {
  for (const [key, expected] of [['Requiere', true], ['Requiere-no', false]]) {
    for (const rule of meta(key)) {
      const [path, pattern] = rule.split(' ~ ');
      if (new RegExp(pattern, 'm').test(readAll(path)) !== expected)
        die(`Falta información tuya: ${path} ${expected ? 'debe' : 'no debe'} contener /${pattern}/`);
    }
  }
}

function git(...args) {
  const r = run('git', args);
  if (!r.ok) die(`git ${args[0]} falló:\n${r.all}`);
  return r.out;
}

function agent(name, prompt, tools, model) {
  const args = [`--agent=${name}`, '-s', '--no-ask-user', '--disable-builtin-mcps', '--deny-tool=shell'];
  args.push('--add-dir=.', ...tools.map((t) => `--allow-tool=${t}`));
  if (model) args.push(`--model=${model}`);
  // Transcripción para diagnosticar permisos (ignorada por git al ser .log).
  args.push(`--share=harness/audits/paso-${nn}.${name}.log`);
  return run(COPILOT, args, prompt);
}

// Diff del paso: incluye archivos nuevos y excluye lo generado por el harness.
function stepDiff() {
  git('add', '-A', '--intent-to-add');
  const paths = ['.', ':(exclude)harness/audits', ':(exclude)package-lock.json', ':(exclude)harness/estado.json'];
  return {
    text: git('diff', 'HEAD', '--relative', '--unified=3', '--', ...paths),
    files: git('diff', 'HEAD', '--relative', '--name-only', '--', ...paths).split('\n').filter(Boolean),
  };
}

// El harness entrega spec, informes y diff en el prompt: el agente no depende de permisos para leerlos.
const embed = (title, content) => `\n\n--- ${title} ---\n${content.trim()}\n--- fin ${title} ---`;
const DENIED = /permission denied|acceso[^\n]{0,60}denegado|resolver el acceso|no (pude|puedo) (leer|acceder)|^BLOQUEO:/im;

const designContext = [...new Set(specText.match(/harness\/diseno\/[\w-]+\.html/g) ?? [])]
  .map((path) => embed(path, readFileSync(path, 'utf8')))
  .join('');

const isFile = (path) => existsSync(path) && statSync(path).isFile();

function localImports(path) {
  if (!/^src\/.+\.tsx?$/.test(path)) return [];
  const found = readFileSync(path, 'utf8').matchAll(/(?:from\s+|import\s*\(\s*|import\s+)['"]((?:\.|@\/)[^'"]+)['"]/g);
  return [...found].flatMap(([, spec]) => {
    const base = spec.startsWith('@/') ? `src/${spec.slice(2)}` : join(dirname(path), spec).replaceAll('\\', '/');
    const match = ['', '.ts', '.tsx', '/index.ts'].map((ext) => base + ext).find(isFile);
    return match ? [match] : [];
  });
}

// Lo que el auditor necesita y no está completo en el diff (los archivos nuevos ya lo están).
function auditContext(changed) {
  const added = new Set(git('diff', 'HEAD', '--relative', '--name-only', '--diff-filter=A').split('\n'));
  const wanted = new Set(['package.json', ...changed, ...changed.filter(isFile).flatMap(localImports)]);
  return [...wanted]
    .filter((path) => !added.has(path) && isFile(path))
    .map((path) => embed(path, readFileSync(path, 'utf8')))
    .join('');
}

function runChecks() {
  for (const name of CHECKS) {
    const r = run('npm', ['run', '--silent', name]);
    if (!r.ok) return `FALLÓ: npm run ${name}\n${r.all.trim().split('\n').slice(-40).join('\n')}`;
    console.log(`  ✓ ${name}`);
  }
  return null;
}

function block(reason, detail) {
  writeFileSync(
    file('bloqueo.md'),
    `# Paso ${nn} bloqueado\n\nMotivo: ${reason}\n\n${detail}\n\n## Cómo seguir\n` +
      `1. Corrige la causa. Si editas la spec o configuración, haz commit solo de esos archivos.\n2. Vuelve a ejecutar: npm run paso -- ${nn}\n` +
      `No descartes los cambios: PASO_AUDITAR=1 reaudita sin volver a programar.\n`,
  );
  die(`✗ Paso ${nn} bloqueado: ${reason}. Revisa ${file('bloqueo.md')}`);
}

if (!run('git', ['rev-parse', 'HEAD']).ok) die('Falta el commit inicial: git init && git add -A && git commit -m base');
if (state.done.includes(nn)) die(`El paso ${nn} ya está completado.`);
const pending = readdirSync('harness/pasos').map((f) => f.slice(0, 2)).filter((n) => n < nn && !state.done.includes(n));
if (pending.length)
  die(`Completa antes los pasos: ${pending.join(', ')}. ¿Hiciste merge del PR y git pull en main?`);
const onBranch = git('branch', '--show-current').trim();
if (!(state.current === nn && onBranch === branch)) {
  if (git('status', '--porcelain').trim()) die('Hay cambios sin commit. Haz commit o descártalos.');
  if (onBranch !== 'main') die('Empieza desde main: git switch main && git pull');
  checkRequirements();
  const exists = run('git', ['rev-parse', '--verify', '--quiet', `refs/heads/${branch}`]).ok;
  git('switch', ...(exists ? [branch] : ['-c', branch]));
}

writeFileSync(STATE, `${JSON.stringify({ ...state, current: nn }, null, 2)}\n`);
rmSync(file('bloqueo.md'), { force: true });

// Al reanudar un paso bloqueado, parte de las correcciones pendientes del auditor.
const pendingAudit = existsSync(file('audit.md')) && readFileSync(file('audit.md'), 'utf8').includes('CHANGES_REQUIRED');
let feedback = state.current === nn && pendingAudit ? file('audit.md') : null;
let previous = '';

for (let i = 1; i <= MAX; i++) {
  console.log(`\n▶ Paso ${nn}, intento ${i}/${MAX}: ejecutor`);
  const order = feedback
    ? `Paso ${nn}: corrige SOLO los problemas del informe incluido.`
    : `Implementa el paso ${nn}.`;
  const task =
    `${order} La spec ya está incluida aquí; no vuelvas a abrirla.` +
    embed(spec, specText) +
    designContext +
    (feedback ? embed(feedback, readFileSync(feedback, 'utf8')) : '');
  const exec = i === 1 && process.env.PASO_AUDITAR === '1' ? { ok: true, out: '' } : agent('portfolio-ejecutor', task, ['read', 'write'], process.env.PASO_MODEL_EJECUTOR);
  if (!exec.ok) block('Copilot CLI (ejecutor) terminó con error', exec.all.slice(-2000));
  if (/^BLOQUEO:/m.test(exec.out)) block('el ejecutor declaró un bloqueo', exec.out);

  const formatted = run('npm', ['run', '--silent', 'format']);
  const diff = stepDiff();
  if (!diff.files.length) block('el ejecutor no produjo cambios', exec.out);
  const hash = createHash('sha1').update(diff.text).digest('hex');
  if (hash === previous) block('sin progreso entre intentos', `Último reporte: ${feedback}`);
  previous = hash;

  const forbidden = diff.files.filter((f) => PROTECTED.test(f));
  if (forbidden.length) block('se modificaron archivos protegidos', forbidden.join('\n'));

  const failure = formatted.ok ? runChecks() : `FALLÓ: npm run format\n${formatted.all.slice(-3000)}`;
  if (failure) {
    writeFileSync(file('checks.log'), `${failure}\n`);
    console.log('  ✗ checks: se omite la auditoría para ahorrar tokens');
    feedback = file('checks.log');
    continue;
  }

  console.log('▶ auditor');
  writeFileSync(file('diff'), diff.text);
  const audit = agent(
    'portfolio-auditor',
    `Audita el paso ${nn}. NO uses herramientas: todo lo necesario está incluido aquí. ` +
      'Los checks ya pasaron. No respondas BLOQUEO; lo que no puedas verificar con este contenido ' +
      'anótalo al final como "No verificado: ..." y no lo cuentes como hallazgo.' +
      auditContext(diff.files) +
      embed(spec, specText) +
      designContext +
      embed('diff', diff.text),
    ['read'],
    process.env.PASO_MODEL_AUDITOR,
  );
  if (!audit.ok) block('Copilot CLI (auditor) terminó con error', audit.all.slice(-2000));

  // Una auditoría sin acceso a los archivos no es un veredicto.
  const preamble = audit.out.split(/^STATUS:/m)[0];
  if (DENIED.test(preamble)) block('el auditor no pudo leer archivos', audit.out);

  const status = audit.out.match(/^STATUS:\s*(APPROVED|CHANGES_REQUIRED)\s*$/m)?.[1] ?? 'CHANGES_REQUIRED';
  writeFileSync(file('audit.md'), `${audit.out.trim()}\n`);
  if (stepDiff().text !== diff.text) block('el auditor modificó código', '');

  if (status === 'APPROVED') {
    writeFileSync(STATE, `${JSON.stringify({ done: [...state.done, nn] }, null, 2)}\n`);
    git('add', '-A');
    const links = [...meta('Cierra').map((v) => [v, 'Closes']), ...meta('Refs').map((v) => [v, 'Refs'])];
    const body = links.flatMap(([v, verb]) => v.split(' ').map((n) => `${verb} ${n}`)).join('\n');
    git('commit', '-m', subject, '-m', body);
    console.log(`\n✓ Paso ${nn} aprobado en la rama ${branch}.`);
    if (process.env.PASO_PR === '1') {
      git('push', '-u', 'origin', branch);
      const pr = run('gh', ['pr', 'create', '--fill', '--base', 'main']);
      console.log(pr.all.trim());
    } else console.log('Siguiente: git push -u origin HEAD, abre el PR y haz merge.');
    process.exit(0);
  }
  console.log('  ✗ el auditor pide cambios');
  feedback = file('audit.md');
}

const last = feedback ? readFileSync(feedback, 'utf8') : '';
block(`no aprobó tras ${MAX} intentos`, last);