// Makes the small copies the photography page's grids show: every photo of its public Lychee albums, 400 px wide,
// as public/r/photos/<hash>.avif (the hash is the photo's own file name on photos.chiambucket.com, so a copy never
// goes stale), and lists them in app/photography/baked.json (the first six letters of each hash). Only reads the
// photo server. Run it after adding photos; until then the page shows the server's own small version of a new
// photo (app/photography/Gallery.tsx).
//   node scripts/gen-photos.mjs
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const SERVER = 'https://photos.chiambucket.com';
const OUT = 'public/r/photos';
const albums = [...readFileSync('app/photography/PhotographyClient.tsx', 'utf8').matchAll(/albumId: '([^']+)'/g)].map((m) => m[1]);
mkdirSync(OUT, { recursive: true });
sharp.concurrency(1);

const todo = new Map();
await Promise.all(albums.map(async (id) => {
  const { photos } = await (await fetch(`${SERVER}/api/v2/Embed/${id}`)).json();
  for (const { size_variants: v } of photos) {
    const small = (v.small2x ?? v.small ?? v.medium)?.url;
    const hash = small?.match(/([\w/]+)\.\w+$/)?.[1].split('/').slice(-3).join('');
    if (hash && !existsSync(`${OUT}/${hash}.avif`)) todo.set(hash, small);
  }
}));

const jobs = [...todo];
let bytes = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job; (job = jobs.pop());) {
    const [hash, url] = job;
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const avif = await sharp(Buffer.from(await r.arrayBuffer())).rotate().resize({ width: 400, withoutEnlargement: true }).avif({ quality: 45, effort: 5 }).toBuffer();
      writeFileSync(`${OUT}/${hash}.avif`, avif);
      bytes += avif.length;
    } catch (e) { console.warn('skipped', url, e.message); }
  }
}));
writeFileSync('app/photography/baked.json', JSON.stringify(readdirSync(OUT).filter((f) => f.endsWith('.avif')).map((f) => f.slice(0, 6)).sort().join('')) + '\n');
console.log(`${todo.size} new photos, ${Math.round(bytes / 1024)} KB`);
