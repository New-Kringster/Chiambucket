'use client';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import PageLink from './PageLink';
import { usePathname } from 'next/navigation';
import { isEmbed } from '../lib/embed';
import { splitLang, localize } from '../lib/i18n';
import { SHELL } from '../lib/shell';
import LangGlobe, { LangSheet } from './LangGlobe';
import { blobPath, type Capsule } from './navBlob';
import './nav.css';

// My work lights up across the whole run of project stories, but it takes you
// to the All projects gallery at the end of them.
const PORTFOLIO_ID = 'portfolio-items-holder';
const PROJECTS_ID = 'projects';

type Key = 'home' | 'work' | 'photography' | 'homelab' | 'contact';
// paths are the English ones; each render localizes them (lib/i18n.ts) and labels them (lib/shell.ts)
const LINKS: { key: Key; href: string }[] = [
  { key: 'home', href: '/' },
  { key: 'photography', href: '/photography' },
  { key: 'homelab', href: '/homelab' },
  { key: 'contact', href: '/contact' },
];
const WORK = { key: 'work' as const, href: `/#${PROJECTS_ID}` };

/*
  The nav is a row of separate small pieces rather than one long bar: the logo
  on its own, a segmented pill of pages, and "My work" on its own at the
  right. The current one sits in a dark inner pill, the mark, which slides
  from item to item: on the homepage it jumps from Home to My work while the
  projects section is in the middle of the screen, and back again. On phones
  the page pill folds into a round menu button that opens a small dropdown.
  Styles: components/nav.css.

  As the page scrolls, the pieces slide together and merge into one compact
  bar, in the middle (on phones, at the right), like metaballs. My work joins
  the end of the page pill and becomes one more option in the list, and on
  desktop the language globe joins the end of the bar: the logo gets a chip that swells out of a
  point, and where two pieces come close a neck of glass reaches across and
  thickens until they fuse (geometry in components/navBlob.ts). The glass for
  all of them is one layer clipped to that shape, with the rim and shadow
  drawn by an SVG filter from the same shape. Scrolling back up pulls them
  apart again. With reduced motion or reduced transparency the pieces stay
  where they are, each with its own glass.

  On phones My work is also the first row of the menu. Opening the menu drops
  the words into that row: they start where the pill's label is and slide
  down into the list while the rest of the menu fades in. The pill's dark
  fill fades out where it is and its glass shrinks out of the bar (the logo
  slides over to close the gap). Closing it lifts the words back up into the
  pill, and the fill fades back in under them.
*/

// How far the page scrolls (px) for the pieces to come all the way together.
const MERGE_SPAN = 260;
// How much neighbouring pieces overlap once merged, so the bar is one piece.
const MERGED_OVERLAP = 4;
// Width of the mark element (px): wide enough to reach from the page pill to My work.
const MARK_W = 3000;
// How long the menu's My work row takes to drop from the pill, or rise back (ms); nav.css matches it.
const DROP_MS = 380;
export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // the language comes from the path (/ja/...); `base` is the page's English path
  const { lang, base } = splitLang(pathname);
  const t = SHELL[lang];
  const menuRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const close = () => setOpen(false);
  // On the homepage: is the projects section in the middle of the screen?
  const [atWork, setAtWork] = useState(false);

  const active: Key | null = base === '/' ? (atWork ? 'work' : 'home')
    : LINKS.find((l) => l.key !== 'home' && base.startsWith(l.href))?.key ?? null;
  const activeRef = useRef(active);
  activeRef.current = active;
  // the mark's placer, so the merge can keep the mark on My work while it moves
  const placeMark = useRef<() => void>(() => {});
  // tells the merge that My work has dropped into the menu (1) or come back (0)
  const dropPill = useRef<(v: number) => void>(() => {});
  const dropTimer = useRef(0);
  const dropped = useRef(false);

  /* On the homepage, Home and My work scroll the page instead of navigating.
     Leaving it to the href would do nothing on a repeat click, because the URL
     still carries #projects from last time and the router sees
     no change. Elsewhere they are ordinary links to the homepage. */
  const scrollTo = (e: React.MouseEvent, key: 'home' | 'work') => {
    close();
    if (base !== '/') return;
    e.preventDefault();
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    setAtWork(key === 'work');
    if (key === 'home') {
      window.scrollTo({ top: 0, behavior });
      window.history.replaceState(null, '', localize('/', lang));
      return;
    }
    document.getElementById(PROJECTS_ID)?.scrollIntoView({ behavior, block: 'start' });
    window.history.replaceState(null, '', localize(`/#${PROJECTS_ID}`, lang));
  };

  // Watch the projects section on the homepage: My work lights up while it
  // crosses the middle of the screen.
  useEffect(() => {
    setAtWork(false);
    if (base !== '/') return;
    const section = document.getElementById(PORTFOLIO_ID);
    if (!section) return;
    const io = new IntersectionObserver(([e]) => setAtWork(e.isIntersecting), { rootMargin: '-50% 0px -50% 0px' });
    io.observe(section);
    return () => io.disconnect();
  }, [base]);

  /* The mark: one dark pill living in the page pill, cut to the current item
     with clip-path. It is far wider than the pill, so it can also reach My
     work once that has merged onto the end of the list. Its two edges are
     separate animated lengths measured from the pill's left edge, and the
     leading edge moves first, so it stretches towards the next item and then
     catches up, a small jump. Where the mark cannot show (phones, where the
     pill is folded away, or My work standing on its own), the current item
     keeps its own dark background instead. */
  const placed = useRef(false);
  useEffect(() => {
    const header = headerRef.current;
    const pill = linksRef.current;
    const mark = markRef.current;
    if (!header || !pill || !mark) return;
    const place = () => {
      const key = activeRef.current;
      const item = key ? header.querySelector<HTMLElement>(`:is(.pnav-links, .pnav-work) > [data-key="${key}"]`) : null;
      const pillShown = pill.getClientRects().length > 0;
      const reachable = key !== 'work' || header.classList.contains('is-blob');
      if (!item || !pillShown || !reachable) { header.classList.remove('has-mark'); placed.current = false; return; }
      const box = pill.getBoundingClientRect();
      const it = item.getBoundingClientRect();
      const l = it.left - box.left - pill.clientLeft;
      const r = MARK_W - (it.right - box.left - pill.clientLeft);
      const prevL = parseFloat(mark.style.getPropertyValue('--mark-l')) || 0;
      if (Math.abs(l - prevL) > 1) mark.classList.toggle('to-right', l > prevL);
      mark.style.setProperty('--mark-l', `${l.toFixed(1)}px`);
      mark.style.setProperty('--mark-r', `${r.toFixed(1)}px`);
      if (!placed.current) {
        // first placement: no slide in from nowhere
        mark.classList.remove('is-live');
        header.classList.add('has-mark');
        placed.current = true;
        requestAnimationFrame(() => requestAnimationFrame(() => mark.classList.add('is-live')));
      }
    };
    placeMark.current = place;
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  // The phone menu closes on Escape (focus returns to its button) or a tap outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); menuRef.current?.focus(); }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!sheetRef.current?.contains(t) && !menuRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  /* My work drops into the menu and rises back out of it (phones only). The
     menu's row is moved with translate so its label sits on the pill's
     label, then let go, so the words slide down into their row; closing runs
     the same thing backwards. It runs before paint, so the row is never seen
     in its place before it has been moved onto the pill. */
  useLayoutEffect(() => {
    const header = headerRef.current;
    const sheet = sheetRef.current;
    const pill = workRef.current;
    const item = pill?.querySelector<HTMLElement>('.pnav-item');
    const row = sheet?.querySelector<HTMLElement>('.pnav-sheet-work');
    if (!header || !sheet || !pill || !item || !row) return;
    const phone = pill.getClientRects().length > 0 && sheet.getClientRects().length > 0;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.clearTimeout(dropTimer.current);
    // put the row's label on the pill's label, in the pill's ink
    const aim = () => {
      const a = item.getBoundingClientRect();
      const b = row.getBoundingClientRect();
      const ink = item.classList.contains('is-active') ? 1 : parseFloat(getComputedStyle(pill).getPropertyValue('--ink'));
      const pad = (el: HTMLElement) => parseFloat(getComputedStyle(el).paddingLeft) || 0;
      row.style.setProperty('--fx', `${(a.left + pad(item) - (b.left + pad(row))).toFixed(1)}px`);
      row.style.setProperty('--fy', `${(a.top + a.height / 2 - (b.top + b.height / 2)).toFixed(1)}px`);
      row.style.setProperty('--fink', `${Number.isFinite(ink) ? ink : 1}`);
    };
    const settle = (from: boolean) => {
      sheet.classList.add('no-anim');
      sheet.classList.remove('is-landed');
      sheet.classList.toggle('is-from', from);
      void row.offsetWidth;
      sheet.classList.remove('no-anim');
      void row.offsetWidth;
    };
    if (open) {
      if (!phone) return;
      dropped.current = true;
      header.classList.remove('is-lifting');
      header.classList.add('is-dropped');
      dropPill.current(1);
      if (calm) return;
      settle(false);
      aim();
      settle(true);
      requestAnimationFrame(() => sheet.classList.remove('is-from'));
      return;
    }
    if (!dropped.current) return;
    dropped.current = false;
    dropPill.current(0);
    if (calm || !phone) { header.classList.remove('is-dropped'); return; }
    sheet.classList.remove('is-from');
    aim();
    sheet.classList.add('is-from');
    // the pill's words come back the moment the row's arrive on them, and the
    // row hides; it goes home once the menu has hidden (420ms after it closes)
    dropTimer.current = window.setTimeout(() => {
      sheet.classList.add('is-landed');
      header.classList.add('is-lifting');
      header.classList.remove('is-dropped');
      dropTimer.current = window.setTimeout(() => {
        header.classList.remove('is-lifting');
        settle(false);
      }, 260);
    }, DROP_MS);
  }, [open]);
  useEffect(() => () => window.clearTimeout(dropTimer.current), []);

  // A route change always closes the menu.
  useEffect(() => { setOpen(false); }, [pathname]);

  /* The merge. Measures where each piece sits on its own, then on every
     scroll eases a progress value towards scrollY / MERGE_SPAN and moves the
     pieces from their own places to their places in the merged bar. */
  useEffect(() => {
    const header = headerRef.current;
    const glass = glassRef.current;
    const edge = edgeRef.current;
    const sheet = sheetRef.current;
    if (!header || !glass || !edge || !sheet) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const clear = window.matchMedia('(prefers-reduced-transparency: reduce)');

    type Piece = { el: HTMLElement; x0: number; w: number; cy: number; r: number; dx: number; grows: boolean };
    let pieces: Piece[] = [];
    let menuDx = 0;
    let phone = false;
    let p = 0;
    // how far My work has dropped into the phone menu, 0 to 1, and where it is heading
    let drop = 0;
    let dropTo = 0;
    let frame = 0;
    let last = 0;
    let on = false;

    // the language globe (LangGlobe) is the last piece on desktop; on phones it is not shown
    const globe = () => header.querySelector<HTMLElement>('.pnav-lang');

    const measure = () => {
      const all = [logoRef.current, linksRef.current, workRef.current, menuRef.current, globe()];
      all.forEach((el) => { if (el) el.style.translate = ''; });
      sheet.style.translate = '';
      const shown = all.filter((el): el is HTMLElement => !!el && el.getClientRects().length > 0);
      pieces = shown.map((el) => {
        const r = el.getBoundingClientRect();
        return { el, x0: r.left, w: r.width, cy: r.top + r.height / 2, r: r.height / 2, dx: 0, grows: el === logoRef.current };
      });
      // one height and one centre line for all, taken from the pills, so the merged bar is even
      const ref = pieces.find((q) => !q.grows) ?? pieces[0];
      if (ref) pieces.forEach((q) => { q.r = ref.r; q.cy = ref.cy; });
      // the merged bar, each piece overlapping the next a little: centred, or
      // on phones (no page pill) kept at the right where the menu button is
      const total = pieces.reduce((sum, q) => sum + q.w, 0) - MERGED_OVERLAP * (pieces.length - 1);
      phone = !pieces.some((q) => q.el === linksRef.current);
      let x = phone ? Math.max(...pieces.map((q) => q.x0 + q.w)) - total : (window.innerWidth - total) / 2;
      for (const q of pieces) { q.dx = x - q.x0; x += q.w - MERGED_OVERLAP; }
      // the phone dropdown follows the menu button, but never past the left edge of the screen
      menuDx = pieces.find((q) => q.el === menuRef.current)?.dx ?? 0;
      const sheetBox = sheet.getBoundingClientRect();
      if (sheetBox.width) menuDx = Math.max(menuDx, 14 - (sheetBox.right - sheet.offsetWidth));
    };

    const draw = () => {
      // ease out: quick to set off, slow as they meet, so the necks can be seen forming
      const move = 1 - Math.pow(1 - p, 4);
      /* While My work is down in the phone menu its glass leaves the bar. In
         the merged bar it narrows from the left into the menu button and the
         logo slides over with its left edge, so the necks stay whole and the
         logo ends up joined to the menu button; on its own (top of the page)
         it shrinks to a point. */
      const wq = phone ? pieces.find((q) => q.el === workRef.current) : undefined;
      const slide = wq ? drop * move * (wq.w - MERGED_OVERLAP) : 0;
      const caps: Capsule[] = pieces.map((q) => {
        let x0 = q.x0 + q.dx * move;
        let x1 = x0 + q.w;
        let s = q.grows ? Math.min(1, p / 0.25) : 1;
        let tx = q.dx * move;
        if (q.grows) { x0 += slide; x1 += slide; tx += slide; }
        if (q === wq) { x0 += slide; s = 1 - drop * (1 - move); }
        q.el.style.translate = `${tx.toFixed(2)}px 0`;
        return { x0, x1, cy: q.cy, r: q.r, s };
      });
      sheet.style.translate = `${(menuDx * move).toFixed(2)}px 0`;
      // My work is lit (a dark pill) while it stands on its own, and turns into
      // a plain option in the moment it joins its neighbour: over the last
      // 30px of the gap, while the neck forms. Its text flips colour over the
      // middle of that, so it never sits grey on grey.
      const wi = pieces.findIndex((q) => q.el === workRef.current);
      if (wi > 0) {
        const gap = caps[wi].x0 - caps[wi - 1].x1;
        const t = Math.min(1, Math.max(0, (30 - gap) / 28));
        const lit = 1 - t * t * (3 - 2 * t);
        const ink = Math.min(1, Math.max(0, (lit - 0.35) / 0.3));
        workRef.current!.style.setProperty('--lit', lit.toFixed(3));
        workRef.current!.style.setProperty('--ink', ink.toFixed(3));
      }
      const d = blobPath(wq && drop > 0.999 ? caps.filter((_, i) => pieces[i] !== wq) : caps);
      glass.style.clipPath = `path('${d}')`;
      edge.setAttribute('d', d);
      header.classList.toggle('is-merged', p > 0.98);
      if (activeRef.current === 'work') placeMark.current();
    };

    const tick = (now: number) => {
      frame = 0;
      const target = Math.min(1, Math.max(0, window.scrollY / MERGE_SPAN));
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      p += (target - p) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - p) < 0.0005) p = target;
      drop += (dropTo - drop) * (1 - Math.exp(-dt * 14));
      if (Math.abs(dropTo - drop) < 0.001) drop = dropTo;
      draw();
      if (p !== target || drop !== dropTo) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const wake = () => { if (on && !frame) frame = requestAnimationFrame(tick); };
    dropPill.current = (v: number) => { dropTo = v; if (on) wake(); else drop = v; };

    const setUp = () => {
      on = !calm.matches && !clear.matches;
      header.classList.toggle('is-blob', on);
      if (!on) {
        cancelAnimationFrame(frame);
        frame = 0;
        [logoRef.current, linksRef.current, workRef.current, menuRef.current, globe(), sheet].forEach((el) => { if (el) el.style.translate = ''; });
        workRef.current?.style.removeProperty('--lit');
        workRef.current?.style.removeProperty('--ink');
        placeMark.current();
        return;
      }
      measure();
      p = Math.min(1, Math.max(0, window.scrollY / MERGE_SPAN));
      draw();
      placeMark.current();
    };
    setUp();
    document.fonts?.ready.then(setUp);
    let resizeTimer = 0;
    const onResize = () => { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(setUp, 120); };
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', onResize);
    calm.addEventListener('change', setUp);
    clear.addEventListener('change', setUp);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', onResize);
      calm.removeEventListener('change', setUp);
      clear.removeEventListener('change', setUp);
      dropPill.current = () => {};
    };
  }, [pathname]);

  const link = (l: { key: Key; href: string }, extra = '') => (
      <PageLink
        key={l.key}
        href={localize(l.href, lang)}
        data-key={l.key}
        className={`pnav-item${extra}${active === l.key ? ' is-active' : ''}`}
        aria-current={active === l.key ? (l.key === 'work' ? 'location' : 'page') : undefined}
        onClick={l.key === 'home' || l.key === 'work' ? (e) => scrollTo(e, l.key as 'home' | 'work') : close}
      >
        {t[l.key]}
      </PageLink>
  );

  if (isEmbed(pathname)) return null;
  return (
    <header className="pnav" ref={headerRef} data-nosnippet>
      {/* the glass for every piece, drawn as one merging shape */}
      <div className="pnav-blob" aria-hidden="true">
        <div className="pnav-blob-glass" ref={glassRef} />
        <svg className="pnav-blob-edge">
          <defs>
            <filter id="pnav-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              {/* a soft shadow under it, outside the shape only */}
              <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="blur" />
              <feOffset in="blur" dy="9" result="drop" />
              <feComposite in="drop" in2="SourceAlpha" operator="out" result="dropOut" />
              <feFlood className="pnav-fl-drop" result="dropColour" />
              <feComposite in="dropColour" in2="dropOut" operator="in" result="shadow" />
              {/* a thin edge all the way round */}
              <feMorphology in="SourceAlpha" operator="erode" radius="1" result="inner" />
              <feComposite in="SourceAlpha" in2="inner" operator="out" result="ring" />
              <feFlood className="pnav-fl-edge" result="edgeColour" />
              <feComposite in="edgeColour" in2="ring" operator="in" result="edge" />
              {/* the bright rim on the top-left edges and a dimmer one bottom-right */}
              <feOffset in="SourceAlpha" dx="1.5" dy="1.5" result="downRight" />
              <feComposite in="SourceAlpha" in2="downRight" operator="out" result="topLeft" />
              <feFlood className="pnav-fl-rim" result="rimColour" />
              <feComposite in="rimColour" in2="topLeft" operator="in" result="rim" />
              <feOffset in="SourceAlpha" dx="-1" dy="-1" result="upLeft" />
              <feComposite in="SourceAlpha" in2="upLeft" operator="out" result="bottomRight" />
              <feFlood className="pnav-fl-rim2" result="rim2Colour" />
              <feComposite in="rim2Colour" in2="bottomRight" operator="in" result="rim2" />
              <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="edge" />
                <feMergeNode in="rim2" />
                <feMergeNode in="rim" />
              </feMerge>
            </filter>
          </defs>
          <path ref={edgeRef} filter="url(#pnav-edge)" />
        </svg>
      </div>

      <PageLink href={localize('/', lang)} className="pnav-logo" onClick={(e) => scrollTo(e, 'home')} ref={logoRef}>
        <img src="/images/logo-small.webp" alt={t.logoAlt} width={144} height={101} />
      </PageLink>

      <nav className="pnav-pill pnav-links" aria-label="Main" ref={linksRef}>
        <span className="pnav-mark" ref={markRef} aria-hidden="true" />
        {LINKS.map((l) => link(l))}
      </nav>

      <div className="pnav-right">
        <div className="pnav-pill pnav-work" ref={workRef}>{link(WORK)}</div>
        <button
          ref={menuRef}
          type="button"
          className={`pnav-circle pnav-menu${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls="pnav-sheet"
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <LangGlobe lang={lang} base={base} />
      </div>

      <div ref={sheetRef} id="pnav-sheet" className={`pnav-sheet${open ? ' is-open' : ''}`}>
        <nav aria-label="Main (menu)">
          {link(WORK, ' pnav-sheet-work')}
          {LINKS.map((l) => link(l))}
        </nav>
        <LangSheet lang={lang} base={base} menuOpen={open} />
      </div>
    </header>
  );
}
