/* Kept free of imports: scripts/pack-3d.mjs runs it too, to check that every point survives. */
/** scan.bin.z (scripts/pack-3d.mjs) back to scan.bin's layout: the differences added up again, and each 4 degree
    column's points shuffled, always the same way, so the sweep fills a column in at random. */
export function unpackScan(buf: ArrayBuffer): ArrayBuffer {
  const [n, cols] = new Uint32Array(buf, 0, 2), sizes = new Uint32Array(buf, 8, cols), b = new Uint8Array(buf, 8 + cols * 4);
  const out = new ArrayBuffer(4 + n * 9);
  new Uint32Array(out, 0, 1)[0] = n;
  const pos = new Int16Array(out, 4, n * 3), rgb = new Uint8Array(out, 4 + n * 6, n * 3);
  const to = new Uint32Array(n);   // where each stored point goes
  let seed = 9;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  for (let c = 0, at = 0; c < cols; at += sizes[c++]) {
    for (let k = 0; k < sizes[c]; k++) { const j = Math.floor(rnd() * (k + 1)); to[at + k] = to[at + j]; to[at + j] = at + k; }
  }
  for (let a = 0; a < 3; a++) {
    const hi = a * 2 * n, lo = hi + n;
    for (let k = 0, v = 0; k < n; k++) { const z = (b[hi + k] << 8) | b[lo + k]; v += (z >>> 1) ^ -(z & 1); pos[to[k] * 3 + a] = v; }
  }
  const col = 6 * n, green = new Uint8Array(n);
  for (let k = 0, v = 0; k < n; k++) { v = (v + b[col + n + k]) & 255; green[k] = v; rgb[to[k] * 3 + 1] = v; }
  for (const a of [0, 2]) for (let k = 0, v = 0; k < n; k++) { v = (v + b[col + a * n + k]) & 255; rgb[to[k] * 3 + a] = (v + green[k]) & 255; }
  return out;
}
