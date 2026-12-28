/*
  Opens the 3D files that scripts/pack-3d.mjs packed: public/x.glb has a gzipped
  twin, x.glb.z, about half its size. A browser without DecompressionStream
  (Safari before 16.4) gets the original. Each file is fetched once per visit
  and shared, so two scenes on one page don't download it twice.
*/
const files = new Map<string, Promise<ArrayBuffer>>();

export function fetchPacked(url: string): Promise<ArrayBuffer> {
  let p = files.get(url);
  if (!p) {
    p = load(url);
    p.catch(() => files.delete(url));   // a failed download can be tried again
    files.set(url, p);
  }
  return p;
}

/** The unpacked bytes of <url>.z, or null when this browser can't open it. */
export async function gunzip(url: string): Promise<ArrayBuffer | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const r = await fetch(`${url}.z`);
    if (!r.ok || !r.body) return null;
    return await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  } catch { return null; }
}

async function load(url: string): Promise<ArrayBuffer> {
  const packed = await gunzip(url);
  if (packed) return packed;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.arrayBuffer();
}
