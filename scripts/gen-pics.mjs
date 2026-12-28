// Makes the phone-sized AVIF copies lib/pic.ts points at, for every picture in public/images and every still in
// public/videos: public/images/a/b.webp -> public/r/images/a/b.{480,828,1280}.avif
//   node scripts/gen-pics.mjs [path prefix, e.g. public/images/pip]   encodes new and changed pictures (npm run pics)
//   node scripts/gen-pics.mjs --missing                               only pictures with no copies yet (prebuild)
import { readdirSync, statSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { cpus } from 'node:os';

const W = [480, 828, 1280];
const args = process.argv.slice(2);
const walk = (d, ok) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(join(d, e.name), ok)) : ok.test(e.name) ? [join(d, e.name)] : []));
const out = (f, w) => f.replace(/^public\//, 'public/r/').replace(/\.(webp|png|jpe?g)$/i, `.${w}.avif`);

const root = args.find((a) => !a.startsWith('--'));
const files = (root ? [root] : ['public/images', 'public/videos']).flatMap((r) => (statSync(r).isDirectory() ? walk(r, /\.(webp|png|jpe?g)$/i) : [r]));
// a fresh checkout gives every file the same date, so a build only asks whether the copies exist
const upToDate = (f, w) => existsSync(out(f, w)) && (args.includes('--missing') || statSync(out(f, w)).mtimeMs >= statSync(f).mtimeMs);
const todo = files.filter((f) => !W.every((w) => upToDate(f, w)));
if (!todo.length) process.exit(0);
if (args.includes('--missing')) console.log(`${todo.length} pictures have no phone-sized copies; encoding them now. Run \`npm run pics\` and commit public/r to keep builds fast.`);

const { default: sharp } = await import('sharp');
sharp.concurrency(2);
let made = 0, i = 0;
await Promise.all(Array.from({ length: Math.max(2, Math.min(8, cpus().length >> 1)) }, async () => {
  while (i < todo.length) {
    const f = todo[i++];
    mkdirSync(dirname(out(f, W[0])), { recursive: true });
    try {
      const fine = (await sharp(f).metadata()).width < 360; // icons and thumbnails are drawn at about their own size, so they show every loss
      for (const w of W) await sharp(f, { animated: false }).rotate().resize({ width: w, withoutEnlargement: true }).avif({ quality: fine ? 64 : w === 1280 ? 52 : 50, effort: 5, chromaSubsampling: '4:2:0' }).toFile(out(f, w));
      made++;
    } catch (e) { console.warn('skipped', f, e.message); }
  }
}));
console.log(`${made} of ${todo.length} pictures encoded`);
