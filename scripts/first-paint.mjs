/*
  Runs after `next build` (postbuild) and rewrites every prerendered page so its
  first screen needs almost nothing but the HTML itself. On a phone with a poor
  connection the fonts, the full stylesheets, 250 KB of scripts and a dozen
  image preloads used to share the line with the one picture the reader is
  waiting for.

  For each .next/server/app/**\/*.html:
    1. the CSS rules that can match the page's own markup go inline: those of
       the nav and the first block of <main> in <head> (#first-css), the whole
       page's set right after that block (#first-rest), so the first screen can
       paint before the rest has arrived. (The second set repeats the first, so
       the rules keep their order; repeats compress to almost nothing.) Until
       the scripts run, blocks further down skip layout while off screen;
    2. the web fonts' @font-face rules (#first-fonts, from app/layout.tsx) are switched off,
       and their local() stand-ins stay on (#first-local);
    3. the full stylesheets stay in place but `disabled`, so nothing fetches them yet;
    4. the script tags are taken out and listed for a small inline loader;
    5. only the preload of the first screen's own picture (fetchPriority="high") is kept.

  The loader waits until the page has been parsed and that picture is in, then
  switches the fonts on (a returning visitor, who has them already, gets them
  straight away), and once they are in, or on the first touch, scroll or key,
  fetches the stylesheets and scripts together, switches all stylesheets on at
  once (so rules never apply out of order), takes the inline ones out again and
  starts the scripts. Until then it also fades blocks in as they are scrolled to,
  which is otherwise React's job. A button tapped before the scripts run is pressed again once
  they do, and a #link's target is lined up again once the page has settled. Without
  JavaScript, <noscript> links the stylesheets as usual.
*/
import { readFileSync, writeFileSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import postcss from 'postcss';
import { minify, absolute } from './css-tools.mjs';

const APP = '.next/server/app';
const WEB_FONT = /url\(["']?\/fonts\//; // a @font-face whose file has to be fetched, unlike local() and data: ones
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));

/** the file on disk behind a stylesheet's URL */
const onDisk = (url) => (url.startsWith('/_next/') ? '.next/' + url.slice(7) : 'public' + url);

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
function parsed(key, text) {
  if (sheets.has(key)) return sheets.get(key);
  const root = minify(postcss.parse(text()));
  root.walkRules((r) => { if (r.parent.type !== 'atrule' || !/keyframes$/.test(r.parent.name)) wants.set(r, r.selectors.map(needs)); });
  sheets.set(key, root);
  return root;
}
const sheet = (url) => parsed(url, () => absolute(readFileSync(onDisk(url), 'utf8'), posix.dirname(url)));
/** the page's own <style> blocks in a piece of markup */
const styleBlocks = (markup) => [...markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(([, css]) => parsed(css, () => css));

function firstCss(roots, page) {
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
  for (const r of roots) pick(r, css);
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
    if (WEB_FONT.test(f.toString()) || !fam || !said.replace(/["']/g, '').includes(fam)) f.remove();
  });
  return css.toString();
}
/** what the selectors are matched against: the classes, ids, tags and inline styles in a piece of markup */
const inventory = (markup, theme, extra) => ({
  theme, html: markup,
  styles: [...markup.matchAll(/<style[\s\S]*?<\/style>|style="[^"]*"/g)].map((m) => m[0]).join(' '),
  cls: new Set([...[...markup.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)), ...extra]),
  id: new Set([...markup.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])),
  tag: new Set([...markup.matchAll(/<([a-zA-Z][\w-]*)/g)].map((m) => m[1].toLowerCase())),
});

const VOID = /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
/** where the first block of <main> ends, or -1 when little follows it */
function firstBlockEnd(html) {
  const main = html.search(/<main\b/);
  if (main < 0) return -1;
  const re = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|'[^']*'|[^>"'])*?(\/?)>/g;
  re.lastIndex = main;
  let depth = 0;
  for (let m; (m = re.exec(html));) {
    if (!m[3] || VOID.test(m[3].toLowerCase()) || m[4]) continue;
    if (!m[2]) { depth++; continue; }
    depth--;
    if (depth === 0) return -1; // the end of <main>
    if (depth === 1) {
      const end = re.lastIndex, rest = html.slice(end, html.indexOf('</main>', end));
      if (rest.length < 6000) return -1;
      if (end - main < 400) continue; // a skip link or the like: the first real block comes after it
      return end;
    }
  }
  return -1;
}

/* ── the loader; {J} is the list of scripts ── */
const LOADER = `(function(d,w){var J={J},E=['pointerdown','touchstart','keydown','wheel','scroll'],g,f,S,U;
function id(i){return d.getElementById(i)}
function fonts(){var s=id('first-fonts');if(s&&s.media!='all'){s.media='all';s.parentNode.insertBefore(s,s.nextSibling)}}
function flip(){if(f)return;f=1;S.forEach(function(l){l.media='all'});['first-css','first-rest'].forEach(function(i){var c=id(i);c&&c.remove()});J.forEach(function(j){var s=d.createElement('script');s.src=j[0];s.async=true;if(j[1])s.id=j[1];d.head.appendChild(s)});var h=location.hash,q=h.length>1&&!U&&id(decodeURIComponent(h.slice(1)));q&&q.scrollIntoView({behavior:'instant'})}
function go(){if(g)return;g=1;fonts();E.forEach(function(e){w.removeEventListener(e,go)});S=[].slice.call(d.querySelectorAll('link[rel=stylesheet][disabled]'));var n=S.length;
S.forEach(function(l){l.media='print';l.onload=l.onerror=function(){--n||flip()};l.removeAttribute('disabled')});
J.forEach(function(j){var p=d.createElement('link');p.rel='preload';p.as='script';p.href=j[0];p.setAttribute('fetchpriority','low');d.head.appendChild(p)});
n?setTimeout(flip,15000):flip()}
E.forEach(function(e,i){w.addEventListener(e,go,{passive:true});i<4&&w.addEventListener(e,function(){U=1},{passive:true})});
var T,H;function live(b){return Object.keys(b).some(function(k){return k.indexOf('__reactFiber')===0})}
d.addEventListener('pointerdown',function(){T=0},true);
d.addEventListener('click',function c(e){var b=e.isTrusted&&e.target.closest&&e.target.closest('button,[role=button],a[href^="#"]');if(!b)return;if(live(b)){d.removeEventListener('click',c,true);return}T=b;clearInterval(H);H=setInterval(function(){if(T!==b)clearInterval(H);else if(live(b)){clearInterval(H);setTimeout(function(){if(T===b){b.href&&w.addEventListener('click',function(e){e.preventDefault()},{once:true});b.click()}},150)}},100)},true);
var k;function soon(){if(k)return;k=1;fonts();requestAnimationFrame(function(){setTimeout(function(){d.fonts?d.fonts.ready.then(function(){try{localStorage.fonts=1}catch(e){}go()}):go();setTimeout(go,4000)},0)})}
function reveal(){if(!w.IntersectionObserver)return;var R=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){R.unobserve(e.target);e.target.classList.add(e.target.hasAttribute('data-reveal')?'is-visible':'is-in')}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});d.querySelectorAll('[data-reveal],[data-pp-in],.hs-pc').forEach(function(e){R.observe(e)})}
function ready(){reveal();var h=d.querySelector('img[fetchpriority=high]');if(h&&!h.complete&&h.getClientRects().length){h.addEventListener('load',soon);h.addEventListener('error',soon);setTimeout(soon,8000)}else soon()}
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',ready):ready()})(document,window);`;
new Function(LOADER.replace('{J}', '[]')); // a slip in it would leave every page without its scripts, so fail the build instead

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
  // (is-visible and is-in: what the loader adds to blocks as they scroll in)
  const onHtml = ['is-visible', 'is-in', 'sensory-active', 'lg-refract', JSON.parse(nights).includes(theme) ? 'is-night' : 'is-day'];
  const urls = links.map((m) => m[1]);
  for (const u of urls) if (!existsSync(onDisk(u))) throw new Error(`${file}: stylesheet ${u} not found`);
  const cut = firstBlockEnd(markup);
  const files = urls.map(sheet);
  const later = cut < 0 ? [] : styleBlocks(markup.slice(cut)); // a <style> further down the page also has a say in what comes before it
  const all = firstCss([...files, ...later], inventory(markup, theme, onHtml));
  const top = cut < 0 ? all : firstCss([...files, ...later], inventory(markup.slice(0, cut), theme, onHtml));

  const scripts = []; let fonts = '';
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
  const inline = (id, css, more = '') => `<style id="${id}"${more}>${css.replace(/<\//g, '<\\/')}</style>`;
  if (cut >= 0) {
    // the blocks after the first one skip layout and paint while they are off screen, until the scripts take over
    const at = firstBlockEnd(html);
    html = html.slice(0, at) + inline('first-rest', all + '#first-rest~*{content-visibility:auto;contain-intrinsic-size:auto 100vh}') + html.slice(at);
  } else html = html.replace('</main>', '</main><style id="first-rest"></style>'); // a short page: all of <main> is the first block
  // the first screen's rules go before anything that could hold up the first paint, which waits for all of the first
  // block (rel=expect; browsers without it paint when they like)
  const head = inline('first-css', top + 'html{scroll-behavior:auto!important}') + // a smooth jump to a #link would still be running at the switch
     (html.includes('<style id="first-rest">') ? '<link rel="expect" href="#first-rest" blocking="render">' : '');
  html = html.replace(/<link rel="stylesheet"/, (l) => head + l);
  html = html.replace(/<style id="first-fonts">([\s\S]*?)<\/style>/, (_, faces) => {
    fonts = faces;
    // the size-matched local() stand-ins hold the text's place from the start; they come first, so the web fonts win
    const local = (faces.match(/@font-face\s*{[^}]*}/g) || []).filter((f) => !WEB_FONT.test(f)).join('');
    return `<style id="first-local">${local}</style><style id="first-fonts" media="not all">${faces}</style><script>try{if(localStorage.fonts)document.getElementById('first-fonts').media='all'}catch(e){}</script>`;
  });
  if (!fonts) throw new Error(`${file}: no #first-fonts`);
  html = html.replace('<noscript>', `<noscript><style>${fonts}[data-reveal],[data-pp-in],.hs-pc{opacity:1!important;transform:none!important}</style>`);
  writeFileSync(file, html);
  pages++; before += urls.reduce((n, u) => n + readFileSync(onDisk(u)).length, 0); after += top.length;
}
// Next writes the 404 page twice, and this copy is the one Vercel serves
copyFileSync(join(APP, '_not-found.html'), '.next/server/pages/404.html');
console.log(`first paint: ${pages} pages, about ${(after / pages / 1024).toFixed(0)} KB of CSS before the first paint instead of ${(before / pages / 1024).toFixed(0)} KB in files`);
