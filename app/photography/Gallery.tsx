'use client';
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { slowNet } from '@/lib/net';
import hashes from './baked.json';

/*
  One Lychee album as a grid of photos, with the pop-up viewer behind it.

  It stands in for Lychee's own embed script (Vue, a WebAssembly layout engine
  and seven full albums at once: about 17 MB) and draws the same thing from the
  same public JSON: the masonry (150 px columns, 8 px gaps), the viewer, its
  captions and its keys. What differs is how much it asks for:
  - the closed preview fetches only the photos that fit in it, the rest when
    the reader reaches for "Show all" or opens a photo;
  - a photo loads as it nears the screen, from a small AVIF copy baked into the
    site (scripts/gen-photos.mjs). A photo added since the last bake has none
    and falls back to the photo server's small version.
*/

const SERVER = 'https://photos.chiambucket.com';
const COLUMN = 150;
const GAP = 8;

type Variant = { url: string | null; width: number; height: number } | null;
type Photo = {
  id: string;
  title: string | null;
  description: string | null;
  size_variants: Partial<Record<'original' | 'medium2x' | 'medium' | 'small2x' | 'small' | 'thumb2x' | 'thumb' | 'placeholder', Variant>>;
  exif: Partial<Record<'make' | 'model' | 'lens' | 'iso' | 'aperture' | 'shutter' | 'focal' | 'taken_at', string | null>>;
};
type Box = { left: number; top: number; width: number; height: number };

const ratioOf = (p: Photo) => {
  const v = p.size_variants;
  const s = [v.original, v.medium, v.small, v.thumb].find((x) => x?.width && x?.height);
  return s ? s.width / s.height : 1;
};

const bakedNames = new Set(hashes.match(/.{6}/g));

/** The baked copy, if there is one: named after the photo's own file on the server, `4b/a1/0d5a….png` → `4ba10d5a….avif`. */
const baked = (p: Photo) => {
  const v = p.size_variants;
  const name = (v.small2x ?? v.small ?? v.medium)?.url?.match(/([\w/]+)\.\w+$/)?.[1].split('/').slice(-3).join('');
  return name && bakedNames.has(name.slice(0, 6)) ? `/r/photos/${name}.avif` : null;
};

/** Everything a grid photo can be drawn from, smallest first. */
const sourcesOf = (p: Photo) => {
  const v = p.size_variants;
  return [baked(p), v.small?.url, v.medium?.url, v.thumb2x?.url].filter((s): s is string => !!s);
};

const columnsIn = (width: number) => {
  const cols = Math.max(1, Math.floor((width + GAP) / COLUMN));
  return { cols, w: Math.ceil((width - GAP * (cols - 1)) / cols) };
};

/** Lychee's masonry: each photo goes to the shortest column. */
function masonry(photos: Photo[], width: number) {
  const { cols, w } = columnsIn(width);
  const ends: number[] = Array(cols).fill(0);
  const boxes = photos.map((p): Box => {
    let c = 0;
    for (let i = 1; i < cols; i++) if (ends[i] < ends[c]) c = i;
    const height = w / ratioOf(p);
    const box = { left: c * (w + GAP), top: ends[c], width: w, height };
    ends[c] += height + GAP;
    return box;
  });
  return { boxes, height: photos.length ? Math.max(...ends) : 0 };
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** A stretch of the album, tried three times: a phone's connection drops now and then. */
async function fetchPhotos(albumId: string, offset: number, limit: number, signal: AbortSignal): Promise<{ photos: Photo[]; total: number }> {
  for (let tries = 0; ; tries++) {
    try {
      const r = await fetch(`${SERVER}/api/v2/Embed/${albumId}?sort=desc&limit=${limit}&offset=${offset}`, { headers: { Accept: 'application/json' }, signal });
      if (!r.ok) throw new Error(`Failed to fetch album: ${r.status}`);
      const j = await r.json();
      return { photos: j.photos, total: j.album.photo_count };
    } catch (e) {
      if (tries === 2 || signal.aborted) throw e;
      await wait(1200 * (tries + 1));
    }
  }
}

/** `open`: the whole album is shown. `soon`: the reader is about to open it, so fetch the rest already. */
export default function Gallery({ albumId, open, soon }: { albumId: string; open: boolean; soon: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, preview: 0 });
  const [data, setData] = useState<{ photos: Photo[]; total: number } | null>(null);
  const [error, setError] = useState('');
  const [viewing, setViewing] = useState<number | null>(null);
  const [round, setRound] = useState(0); // a new round tries again after a failure

  useLayoutEffect(() => {
    const el = root.current!;
    const measure = () => {
      const width = el.clientWidth;
      if (!width) return;
      // the most photos the closed frame (26vh, a little more behind a phone's toolbars) can show: a column is full
      // once it is as tall as the frame, and the widest photos here are 21:9
      const { cols, w } = columnsIn(width);
      const preview = cols * Math.ceil((window.innerHeight * 0.3) / (w / 2.4 + GAP));
      setSize((s) => (s.width === width && s.preview === preview ? s : { width, preview }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const got = data?.photos.length ?? 0;
  const all = open || soon || viewing !== null;
  const wanted = !size.preview ? 0 : all ? Infinity : size.preview;
  const missing = got < Math.min(wanted, data?.total ?? Infinity);

  useEffect(() => {
    if (!missing) return;
    const stop = new AbortController();
    fetchPhotos(albumId, got, all ? 500 : wanted - got, stop.signal).then(
      (d) => {
        if (stop.signal.aborted) return;
        setError('');
        setData((old) => {
          const known = new Set(old?.photos.map((p) => p.id));
          const photos = [...(old?.photos ?? []), ...d.photos.filter((p) => !known.has(p.id))];
          // an empty page means the album ends here, whatever its count says
          return { photos, total: d.photos.length && photos.length > got ? d.total : photos.length };
        });
      },
      (e) => { if (!stop.signal.aborted) setError(e instanceof Error ? e.message : 'Failed to load album'); },
    );
    return () => stop.abort();
  }, [albumId, missing, all, got, wanted, round]);

  // a failed album tries again when the connection is back; one that is partly there keeps trying quietly
  useEffect(() => {
    if (!error) return;
    const again = () => { setError(''); setRound((n) => n + 1); };
    const t = got ? setTimeout(again, 8000) : undefined;
    window.addEventListener('online', again);
    return () => { clearTimeout(t); window.removeEventListener('online', again); };
  }, [error, got]);

  const grid = useMemo(() => (data && size.width ? masonry(data.photos, size.width) : null), [data, size.width]);

  // photos load as they come within half a screen of view; the closed frame hides the rows below it, so those wait
  const near = useRef<{ io: IntersectionObserver; calls: Map<Element, () => void> } | null>(null);
  const watch = useMemo(() => (el: Element, call: () => void) => {
    if (!near.current) {
      const calls = new Map<Element, () => void>();
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        calls.get(e.target)?.();
        calls.delete(e.target);
      }), { rootMargin: '50% 0px' });
      near.current = { io, calls };
    }
    const { io, calls } = near.current;
    calls.set(el, call);
    io.observe(el);
    return () => { io.unobserve(el); calls.delete(el); };
  }, []);

  return (
    <div ref={root} className="phg">
      <style href="ph-gallery" precedence="default">{css}</style>
      {!grid || !data ? (
        error ? <div className="phg-error">{error}</div> : <div className="phg-loading">Loading...</div>
      ) : (
        <div className="phg-grid" style={{ height: grid.height }}>
          {data.photos.map((p, i) => <Thumb key={p.id} photo={p} index={i} {...grid.boxes[i]} watch={watch} onOpen={setViewing} />)}
        </div>
      )}
      {data && viewing !== null && <Viewer photos={data.photos} total={Math.max(data.total, got)} first={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}

type ThumbProps = Box & { photo: Photo; index: number; watch: (el: Element, call: () => void) => () => void; onOpen: (i: number) => void };

const Thumb = memo(function Thumb({ photo, index, left, top, width, height, watch, onOpen }: ThumbProps) {
  const el = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0); // which of the sources: the next one when a file is missing
  const sources = useMemo(() => sourcesOf(photo), [photo]);
  useEffect(() => watch(el.current!, () => setShow(true)), [watch]);
  const soft = photo.size_variants.placeholder?.url;
  return (
    <div ref={el} className="phg-photo" role="button" tabIndex={0} aria-label={`View ${photo.title || 'photo'} in lightbox`}
      style={{ left, top, width, height, backgroundImage: soft ? `url(${soft})` : undefined }}
      onClick={() => onOpen(index)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(index); } }}>
      {show && (
        <img src={sources[Math.min(n, sources.length - 1)]} alt={photo.title || 'Photo'} title={photo.title || undefined} decoding="async"
          onError={() => setN((k) => (k < sources.length - 1 ? k + 1 : k))} />
      )}
    </div>
  );
});

/* ── The viewer ── */

const srcSetOf = (p: Photo) => (['small', 'small2x', 'medium', 'medium2x'] as const)
  .map((k) => p.size_variants[k]).filter((v): v is NonNullable<Variant> => !!v?.url && v.width > 0)
  .map((v) => `${v.url} ${v.width}w`).join(', ');

const dateOf = (iso: string) => {
  try { return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch { return iso; }
};

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{children}</svg>
);

function Viewer({ photos, total, first, onClose }: { photos: Photo[]; total: number; first: number; onClose: () => void }) {
  const overlay = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(first);
  const [info, setInfo] = useState(2); // 0 nothing, 1 the caption, 2 the caption and the camera
  const [state, setState] = useState<'loading' | 'here' | 'failed'>('loading');
  const [leaving, setLeaving] = useState(false);
  const slow = useMemo(() => slowNet(), []);

  const go = (d: number) => { if (i + d >= 0 && i + d < total) { setI(i + d); setState('loading'); } };
  const close = () => { document.body.style.overflow = ''; setLeaving(true); };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => overlay.current?.focus(), 100);
    return () => { clearTimeout(t); document.body.style.overflow = ''; };
  }, []);
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onClose, 300);
    return () => clearTimeout(t);
  }, [leaving, onClose]);

  const p: Photo | undefined = photos[i]; // still on its way when the reader pages past the preview
  const v = p?.size_variants;
  const ratio = p ? ratioOf(p) : 1;
  const x = p?.exif ?? {};
  const camera = [x.make, x.model].filter(Boolean).join(' ');
  const settings = [x.focal, x.aperture && `f/${x.aperture.replace(/^f\//, '')}`, x.shutter, x.iso && `ISO ${x.iso}`].filter(Boolean);

  return createPortal(
    <div ref={overlay} className={`phv${leaving ? ' is-leaving' : ''}`} tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'ArrowRight') go(1);
        else if (e.key === ' ') { e.preventDefault(); setInfo((n) => (n + 1) % 3); }
      }}>
      <button className="phv-close" onClick={close} aria-label="Close" title="Close (Esc)"><span>×</span></button>
      {i > 0 && (
        <button className="phv-nav is-prev" onClick={() => go(-1)} aria-label="Previous photo" title="Previous (←)">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
      )}
      {i < total - 1 && (
        <button className="phv-nav is-next" onClick={() => go(1)} aria-label="Next photo" title="Next (→)">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      )}
      <div className="phv-content">
        <div className="phv-stage">
          {state === 'loading' && <div className="phv-note">Loading...</div>}
          {state === 'failed' && <div className="phv-note is-error">Failed to load image</div>}
          {p && v && (
            // the grid's small copy stands in, at full size, until the sharp one has arrived
            <img key={p.id} className="phv-img" src={v.medium2x?.url || v.medium?.url || v.small2x?.url || v.small?.url || v.thumb2x?.url || ''}
              srcSet={srcSetOf(p)} sizes={`min(${slow ? 45 : 100}vw, ${(ratio * (slow ? 0.45 : 1)).toFixed(4)} * 100vh)`}
              alt={p.title || 'Photo'} title={p.title || undefined}
              style={{ '--r': ratio, aspectRatio: ratio, backgroundImage: baked(p) ? `url("${baked(p)}")` : undefined } as React.CSSProperties}
              onLoad={() => setState('here')} onError={() => setState('failed')} onClick={() => setInfo((n) => (n + 1) % 3)} />
          )}
        </div>
        {p && info > 0 && (
          <div className="phv-info">
            <div className="phv-panel">
              {p.title && <h3>{p.title}</h3>}
              {p.description && <p>{p.description}</p>}
              {info > 1 && (camera || x.lens || settings.length > 0 || x.taken_at) && (
                <div className="phv-exif">
                  {camera && (
                    <div>
                      <Icon><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></Icon>
                      <span>{camera}</span>
                    </div>
                  )}
                  {x.lens && <div><Icon><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /></Icon><span>{x.lens}</span></div>}
                  {settings.length > 0 && <div>{settings.map((s) => <span key={s} className="phv-set">{s}</span>)}</div>}
                  {x.taken_at && <div><Icon><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></Icon><span>{dateOf(x.taken_at)}</span></div>}
                </div>
              )}
              <div className="phv-count">{i + 1} / {total}</div>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/* The values are Lychee's own (its lychee-embed.css). */
const css = `
.phg, .phg * { box-sizing: border-box; }
.phg .phg-loading { padding: 2em; font-size: 1em; text-align: center; opacity: 0.7; }
.phg .phg-error { margin: 1em; padding: 2em; text-align: center; color: #dc2626; background-color: #dc26261a; border: 1px solid #dc26264d; border-radius: 0.5em; }
.phg .phg-grid { position: relative; width: 100%; }
.phg .phg-photo { position: absolute; overflow: hidden; cursor: pointer; outline: none; background: 50% / cover no-repeat; transition: transform 0.2s; }
.phg .phg-photo:hover, .phg .phg-photo:focus { z-index: 1; transform: scale(1.02); }
.phg .phg-photo:focus { outline: 2px solid #38bdf8; outline-offset: 2px; }
.phg .phg-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }

.phv { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; outline: none; background-color: #000000f2; animation: phv-in 0.3s ease; }
.phv.is-leaving { opacity: 0; transition: opacity 0.3s ease; }
@keyframes phv-in { from { opacity: 0; } }
.phv .phv-close, .phv .phv-nav { position: absolute; z-index: 2; display: flex; align-items: center; justify-content: center; color: #fff; cursor: pointer; background: #00000080; border: none; border-radius: 50%; transition: background-color 0.2s; }
.phv .phv-close:hover, .phv .phv-nav:hover { background: #000c; }
.phv .phv-close { top: 1em; right: 1em; width: 3em; height: 3em; }
.phv .phv-close span { font-size: 2em; font-weight: 300; line-height: 1; color: #fff; }
.phv .phv-nav { top: 50%; width: 4em; height: 4em; transform: translateY(-50%); }
.phv .phv-nav.is-prev { left: 2em; }
.phv .phv-nav.is-next { right: 2em; }
.phv .phv-content { display: flex; flex-direction: column; width: 90%; max-width: 1400px; height: 90%; }
.phv .phv-stage { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; container-type: size; }
.phv .phv-img { position: relative; display: block; width: min(100cqw, calc(var(--r) * 100cqh)); max-width: 100%; height: auto; max-height: 100%; object-fit: contain; cursor: pointer; background: 50% / 100% 100% no-repeat; }
.phv .phv-note { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 1.2em; color: #fff; }
.phv .phv-note.is-error { z-index: 1; color: #ff6b6b; }
.phv .phv-info { max-height: 30%; margin-top: 1em; overflow-y: auto; color: #fff; }
.phv .phv-panel { padding: 1em; background: #0000004d; border-radius: 0.5em; }
.phv .phv-panel h3 { margin: 0 0 0.5em; font-size: 1.25em; font-weight: 600; }
.phv .phv-panel p { margin: 0 0 1em; font-size: 1em; opacity: 0.9; }
.phv .phv-exif { display: flex; flex-wrap: wrap; gap: 1em; margin-top: 1em; padding-top: 1em; font-size: 0.9em; opacity: 0.8; border-top: 1px solid #fff3; }
.phv .phv-exif > div { display: flex; align-items: center; gap: 0.5em; }
.phv .phv-set { margin-right: 0.5em; }
.phv .phv-set:not(:last-child)::after { content: '·'; margin-left: 0.5em; opacity: 0.5; }
.phv .phv-count { margin-top: 1em; font-size: 0.9em; text-align: center; opacity: 0.7; }
@media (max-width: 768px) {
  .phv .phv-nav { width: 3em; height: 3em; }
  .phv .phv-nav.is-prev { left: 1em; }
  .phv .phv-nav.is-next { right: 1em; }
  .phv .phv-close { width: 2.5em; height: 2.5em; }
  .phv .phv-exif { font-size: 0.8em; }
}
`;
