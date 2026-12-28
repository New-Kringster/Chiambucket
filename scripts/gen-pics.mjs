// Makes the phone-sized AVIF copies lib/pic.ts points at: public/images/a/b.webp -> public/r/images/a/b.{480,828,1280}.avif
// Only new or changed pictures are encoded. `--check` (run by prebuild) fails when a picture used through pic() has no copies.
//   node scripts/gen-pics.mjs [--check] [path prefix, e.g. public/images/pip]
import { readdirSync, statSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { cpus } from 'node:os';

const W = [480, 828, 1280];
const args = process.argv.slice(2);
const walk = (d, ok) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(join(d, e.name), ok)) : ok.test(e.name) ? [join(d, e.name)] : []));
const out = (f, w) => f.replace(/^public\//, 'public/r/').replace(/\.(webp|png|jpe?g)$/i, `.${w}.avif`);

if (args.includes('--check')) {
  const missing = new Set();
  for (const f of ['app', 'components', 'lib'].flatMap((d) => walk(d, /\.tsx?$/)))
    if (f !== 'lib/pic.ts') for (const m of readFileSync(f, 'utf8').matchAll(/\bpic(?:Url)?\(\s*['"](\/[^'"]+)['"]/g))
      if (!existsSync(out('public' + m[1], W[0]))) missing.add(`${m[1]} (${f})`);
  if (missing.size) { console.error('Pictures without phone-sized copies, run `npm run pics`:\n  ' + [...missing].join('\n  ')); process.exit(1); }
  process.exit(0);
}

const { default: sharp } = await import('sharp');
sharp.concurrency(2);
const root = args.find((a) => !a.startsWith('--')) ?? 'public/images';
const files = (statSync(root).isDirectory() ? walk(root, /\.(webp|png|jpe?g)$/i) : [root]);
let made = 0, i = 0;
await Promise.all(Array.from({ length: Math.max(2, Math.min(8, cpus().length >> 1)) }, async () => {
  while (i < files.length) {
    const f = files[i++];
    if (W.every((w) => existsSync(out(f, w)) && statSync(out(f, w)).mtimeMs >= statSync(f).mtimeMs)) continue;
    mkdirSync(dirname(out(f, W[0])), { recursive: true });
    try {
      for (const w of W) await sharp(f, { animated: false }).rotate().resize({ width: w, withoutEnlargement: true }).avif({ quality: w === 1280 ? 52 : 50, effort: 5, chromaSubsampling: '4:2:0' }).toFile(out(f, w));
      made++;
    } catch (e) { console.warn('skipped', f, e.message); }
  }
}));
console.log(`${made} of ${files.length} pictures encoded`);
