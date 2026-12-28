/*
  Runs after `next build` (postbuild) and rewrites every prerendered page so its
  first screen needs almost nothing but the HTML itself. On a phone with a poor
  connection the fonts, the full stylesheets, 250 KB of scripts and a dozen
  image preloads used to share the line with the one picture the reader is
  waiting for.

  For each .next/server/app/**\/*.html:
    1. the CSS rules that can match the page's own markup go inline in <head>;
    2. the full stylesheets stay in place but `disabled`, so nothing fetches them yet;
    3. the script tags are taken out and listed for a small inline loader;
    4. only the preload of the first screen's own picture (fetchPriority="high") is kept.

  The loader waits until the page has been parsed and that picture is in, or for
  the first touch, scroll or key, whichever comes first. Then it fetches the
  stylesheets and scripts together, switches all stylesheets on at once (so
  rules never apply out of order), and starts the scripts. Without JavaScript,
  <noscript> links the stylesheets as usual.

  It also writes the minified public/mainstyle.css to /_next/static/css/, where
  it is cached for good; app/layout.tsx links it under the same content hash.
*/
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { createHash } from 'node:crypto';
import postcss from 'postcss';

const APP = '.next/server/app';
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));

/* ── mainstyle.css: minified, under a name that changes with its content ── */
const main = readFileSync('public/mainstyle.css', 'utf8');
const mainUrl = `/_next/static/css/main.${createHash('sha256').update(main).digest('hex').slice(0, 12)}.css`;
const squeeze = (v) => v.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ',').trim();
function minify(root) {
  root.walkComments((c) => { c.remove(); });
  root.walk((n) => {
    n.raws = n.type === 'decl' ? { before: '', between: ':', important: n.important ? '!important' : undefined } : { before: '', between: '', after: '', afterName: ' ', semicolon: false };
    if (n.type === 'rule') n.selector = n.selectors.map((s) => s.replace(/\s+/g, ' ').replace(/ ?> ?/g, '>').trim()).join(',');
    // strings (content, svg data) are left exactly as written
    if (n.type === 'decl' && !/["']/.test(n.value)) n.value = squeeze(n.value);
    if (n.type === 'atrule') n.params = n.params.replace(/\s+/g, ' ').trim();
  });
  root.raws = {};
  return root;
}
const absolute = (css, base) => css.replace(/url\((["']?)(?!data:|https?:|\/|#)([^"')]+)\1\)/g, (_, q, u) => `url(${q}${posix.join(base, u)}${q})`);
mkdirSync('.next/static/css', { recursive: true });
writeFileSync(join('.next/static/css', posix.basename(mainUrl)), minify(postcss.parse(absolute(main, '/'))).toString());

/* ── stylesheets, parsed once; each selector reduced to what it needs to match ── */
const LATER = /:(?:hover|active|focus|focus-visible|focus-within|target|checked|disabled|fullscreen|popover-open|open)\b|::(?:selection|view-transition|-webkit-scrollbar|backdrop)/;
/** the classes, ids, tags and data-theme a page must have for this selector to match anything */
function needs(sel) {
  if (LATER.test(sel.replace(/:not\([^)]*\)/g, ''))) return null;
  let s = sel, was;
  // what is inside :not() :is() :where() :has() is not required, so ignore it (keeps too much rather than too little)
  do { was = s; s = s.replace(/:[\w-]+\([^()]*\)/g, ''); } while (s !== was);
  const theme = [...s.matchAll(/\[data-theme=["']?([\w-]+)["']?\]/g)].map((m) => m[1]);
  s = s.replace(/\[[^\]]*\]/g, '').replace(/::?[\w-]+/g, '');
  return {
    theme,
    cls: [...s.matchAll(/\.((?:[\w-]|\\.|[^\x00-\x7f])+)/g)].map((m) => m[1].replace(/\\/g, '')),
    id: [...s.matchAll(/#([\w-]+)/g)].map((m) => m[1]),
    tag: [...s.replace(/[.#](?:[\w-]|\\.|[^\x00-\x7f])+/g, '').matchAll(/[a-zA-Z][\w-]*/g)].map((m) => m[0].toLowerCase()),
  };
}
const sheets = new Map(), wants = new WeakMap(); // rule -> needs() of each of its selectors
function sheet(url) {
  if (sheets.has(url)) return sheets.get(url);
  const root = minify(postcss.parse(absolute(readFileSync(url.replace(/^\/_next\//, '.next/'), 'utf8'), posix.dirname(url))));
  root.walkRules((r) => { if (r.parent.type !== 'atrule' || !/keyframes$/.test(r.parent.name)) wants.set(r, r.selectors.map(needs)); });
  sheets.set(url, root);
  return root;
}

function firstCss(urls, page) {
  const has = (n) => n && n.theme.every((t) => t === page.theme) && n.cls.every((c) => page.cls.has(c)) && n.id.every((i) => page.id.has(i)) && n.tag.every((t) => page.tag.has(t));
  const pick = (from, to) => {
    from.each((n) => {
      if (n.type === 'rule') {
        const need = wants.get(n), keep = need ? n.selectors.filter((_, i) => has(need[i])) : n.selectors;
        if (keep.length) to.append(n.clone({ selector: keep.join(',') }));
      } else if (n.type === 'atrule') {
        if (n.name === 'media' && /\bprint\b/.test(n.params)) return;
        if (n.nodes && /^(?:media|supports|layer|container)$/.test(n.name)) {
          const box = n.clone({ nodes: [] });
          pick(n, box);
          if (box.nodes.length) to.append(box);
        } else to.append(n.clone());
      }
    });
    return to;
  };
  const css = postcss.root();
  for (const u of urls) pick(sheet(u), css);
  // then what nothing kept refers to: custom properties, keyframes, font faces
  let text = css.toString();
  const vars = (t) => new Set([...t.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]));
  for (let i = 0; i < 4; i++) {
    const used = vars(text + page.html); let cut = 0;
    css.walkDecls(/^--/, (d) => { if (!used.has(d.prop)) { const p = d.parent; d.remove(); cut++; if (!p.nodes.length) p.remove(); } });
    if (!cut) break;
    text = css.toString();
  }
  const values = []; css.walkDecls((d) => { if (d.parent.name !== 'font-face') values.push(d.value); });
  const said = values.join(' ') + page.styles;
  css.walkAtRules(/keyframes$/, (k) => { if (!said.includes(k.params)) k.remove(); });
  css.walkAtRules('font-face', (f) => {
    const fam = f.nodes.find((d) => d.prop === 'font-family')?.value.replace(/["']/g, '');
    if (!fam || !said.replace(/["']/g, '').includes(fam)) f.remove();
  });
  return css.toString();
}

/* ── the loader; {J} is the list of scripts ── */
const LOADER = `(function(d,w){var J={J},E=['pointerdown','touchstart','keydown','wheel','scroll'],g,f,S;
function flip(){if(f)return;f=1;S.forEach(function(l){l.media='all'});var c=d.getElementById('first-css');c&&c.remove();J.forEach(function(j){var s=d.createElement('script');s.src=j[0];s.async=true;if(j[1])s.id=j[1];d.head.appendChild(s)})}
function go(){if(g)return;g=1;E.forEach(function(e){w.removeEventListener(e,go)});S=[].slice.call(d.querySelectorAll('link[rel=stylesheet][disabled]'));var n=S.length;
S.forEach(function(l){l.media='print';l.onload=l.onerror=function(){--n||flip()};l.removeAttribute('disabled')});
J.forEach(function(j){var p=d.createElement('link');p.rel='preload';p.as='script';p.href=j[0];p.setAttribute('fetchpriority','low');d.head.appendChild(p)});
n?setTimeout(flip,15000):flip()}
E.forEach(function(e){w.addEventListener(e,go,{passive:true})});
function soon(){setTimeout(go,50)}
function ready(){var h=d.querySelector('img[fetchpriority=high]');if(h&&!h.complete&&h.getClientRects().length){h.addEventListener('load',soon);h.addEventListener('error',soon);setTimeout(go,8000)}else soon()}
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',ready):ready()})(document,window);`;

let pages = 0, before = 0, after = 0;
for (const file of walk(APP)) {
  let html = readFileSync(file, 'utf8');
  if (html.includes('id="first-css"')) continue;
  const headEnd = html.indexOf('</head>');
  const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g)].filter((m) => m.index < headEnd);
  if (!links.length) continue;

  // what the head script will put on <html> for this route
  const path = '/' + file.slice(APP.length + 1).replace(/\.html$/, '').replace(/^index$/, '');
  const map = JSON.parse(html.match(/var m=(\{.*?\});/)[1]);
  const langs = JSON.parse(html.match(/var L=(\{.*?\});/)[1]);
  const [, theme0, nights] = html.match(/\|\|"([\w-]+)";.*?'sensory-active',(\[.*?\])\.indexOf/);
  const seg = path.split('/')[1];
  const base = seg !== 'en' && langs[seg] ? path.slice(seg.length + 1) || '/' : path;
  const theme = map[base] ?? theme0;

  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, '');
  const page = {
    theme, html: markup,
    styles: [...markup.matchAll(/<style[\s\S]*?<\/style>|style="[^"]*"/g)].map((m) => m[0]).join(' '),
    cls: new Set([...markup.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/))),
    id: new Set([...markup.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])),
    tag: new Set([...markup.matchAll(/<([a-zA-Z][\w-]*)/g)].map((m) => m[1].toLowerCase())),
  };
  for (const c of ['sensory-active', 'lg-refract', JSON.parse(nights).includes(theme) ? 'is-night' : 'is-day']) page.cls.add(c);
  const urls = links.map((m) => m[1]);
  for (const u of urls) if (!existsSync(u.replace(/^\/_next\//, '.next/'))) throw new Error(`${file}: stylesheet ${u} not found`);
  const css = firstCss(urls, page);

  const scripts = [];
  html = html.replace(/<script src="([^"]+)"([^>]*)><\/script>/g, (all, src, rest) => {
    if (/nomodule/i.test(rest) || !/async/.test(rest)) return all;
    scripts.push(/id="([^"]+)"/.test(rest) ? [src, rest.match(/id="([^"]+)"/)[1]] : [src]);
    return '';
  });
  html = html
    .replace(/<link rel="preload"[^>]*>/g, (l) => (/as="image"/.test(l) && /fetchpriority="high"/i.test(l) ? l : ''))
    .replace(/<link rel="stylesheet" href="[^"]+"/g, (l) => `${l} disabled=""`);
  const at = html.indexOf('</head>');
  const noscript = `<noscript>${urls.map((u) => `<link rel="stylesheet" href="${u}">`).join('')}</noscript>`;
  html = html.slice(0, at) + noscript + `<script>${LOADER.replace('{J}', JSON.stringify(scripts)).replace(/\n/g, '')}</script>` + html.slice(at);
  // the inline rules go first, before anything that could hold up the first paint
  html = html.replace(/<link rel="stylesheet"/, `<style id="first-css">${css.replace(/<\//g, '<\\/')}</style>$&`);
  writeFileSync(file, html);
  pages++; before += urls.reduce((n, u) => n + readFileSync(u.replace(/^\/_next\//, '.next/')).length, 0); after += css.length;
}
console.log(`first paint: ${pages} pages, about ${(after / pages / 1024).toFixed(0)} KB of CSS inline each instead of ${(before / pages / 1024).toFixed(0)} KB in files`);
