// Packs the 3D files for download, each next to its original as <name>.z (gzip), which lib/unpack.ts opens in the
// browser. Nothing is lost: models are the same bytes, the scan has the same points and colours.
//   - models: meshopt's output is made to be compressed again, and the host doesn't compress .glb files
//   - scan.bin: its points are sorted by place inside each 4 degree column and stored as differences, one byte
//     plane at a time, which gzip then squeezes to under half; the browser shuffles each column again, because the
//     sweep needs a column's points in no particular order
//   - board-ao.webp, the board's soft shading, also becomes a high quality AVIF: a smooth map that lossless WebP
//     stores in four times the bytes (no value is off by more than 9 to 22 of 255)
//   node scripts/pack-3d.mjs
// Browsers keep these for a day or more, so give a changed model or scan a new name.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import sharp from 'sharp';

const zip = (b) => gzipSync(b, { level: 9, memLevel: 9 });
const kb = (n) => (n / 1024).toFixed(0).padStart(5);

for (const dir of ['pip', 'cad-mouse', 'stackchan-lidar', 'waterslop'])
  for (const f of readdirSync(`public/${dir}`).filter((x) => x.endsWith('.glb'))) {
    const src = readFileSync(`public/${dir}/${f}`), out = zip(src);
    writeFileSync(`public/${dir}/${f}.z`, out);
    console.log(`${dir}/${f}`.padEnd(34), kb(src.length), '->', kb(out.length), 'KB');
  }

const ao = await sharp('public/waterslop/board-ao.webp').avif({ quality: 90, effort: 5, chromaSubsampling: '4:4:4' }).toFile('public/waterslop/board-ao.avif');
console.log('waterslop/board-ao.avif'.padEnd(34), kb(ao.size), 'KB');

const file = 'public/stackchan-lidar/scan.bin', b = readFileSync(file), n = b.readUInt32LE(0);
const P = new Int16Array(b.buffer.slice(b.byteOffset + 4, b.byteOffset + 4 + n * 6)), C = b.subarray(4 + n * 6, 4 + n * 9);
const az = Array.from({ length: n }, (_, i) => (Math.atan2(P[i * 3], P[i * 3 + 2]) * 180) / Math.PI), first = az.reduce((a, v) => Math.min(a, v), 1e9);
const col = az.map((a) => Math.floor((a - first) / 4 + 1e-6)), cols = col.reduce((a, v) => Math.max(a, v), 0) + 1;
// Morton order: interleave the bits of x, y and z, so points close in the list are close in the room
const place = (i) => { let r = 0n; for (let k = 0n; k < 14n; k++) for (let a = 0; a < 3; a++) r |= ((BigInt(P[i * 3 + a] + 8192) >> k) & 1n) << (3n * k + BigInt(2 - a)); return r; };
const key = Array.from({ length: n }, (_, i) => place(i));
const id = Array.from({ length: n }, (_, i) => i).sort((x, y) => col[x] - col[y] || (key[x] < key[y] ? -1 : key[x] > key[y] ? 1 : x - y));
const head = Buffer.alloc(8 + cols * 4);
head.writeUInt32LE(n, 0); head.writeUInt32LE(cols, 4);
col.forEach((c) => head.writeUInt32LE(head.readUInt32LE(8 + c * 4) + 1, 8 + c * 4));
const planes = [head];
for (let a = 0; a < 3; a++) {
  const hi = Buffer.alloc(n), lo = Buffer.alloc(n);
  let was = 0;
  id.forEach((i, k) => { const d = P[i * 3 + a] - was, z = ((d << 1) ^ (d >> 31)) & 0xffff; was = P[i * 3 + a]; lo[k] = z & 255; hi[k] = z >> 8; });
  planes.push(hi, lo);
}
for (let a = 0; a < 3; a++) {   // green as it is, red and blue as their difference from it
  const o = Buffer.alloc(n);
  let was = 0;
  id.forEach((i, k) => { const v = a === 1 ? C[i * 3 + 1] : C[i * 3 + a] - C[i * 3 + 1]; o[k] = (v - was) & 255; was = v; });
  planes.push(o);
}
const packed = zip(Buffer.concat(planes));
writeFileSync(`${file}.z`, packed);
console.log('stackchan-lidar/scan.bin'.padEnd(34), kb(b.length), '->', kb(packed.length), 'KB');

// Open it again with the site's own code and compare every point.
const { unpackScan } = await import('../app/stackchan-lidar/unpackScan.ts');
const raw = gunzipSync(packed), back = Buffer.from(unpackScan(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)));
const all = (x) => { const m = x.readUInt32LE(0), r = []; for (let i = 0; i < m; i++) r.push([0, 2, 4].map((o) => x.readInt16LE(4 + i * 6 + o)).join() + '/' + [0, 1, 2].map((o) => x[4 + m * 6 + i * 3 + o]).join()); return r.sort(); };
const A = all(b), B = all(back);
if (back.length !== b.length || A.some((v, i) => v !== B[i])) { console.error('the packed scan does not match the original'); process.exit(1); }
console.log(`checked: all ${n} points match`);
