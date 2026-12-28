import { existsSync, readdirSync, readFileSync } from 'node:fs';

/*
  Language choice. A request for a localized English page (LOCALIZED in
  lib/i18n.ts) is sent to the same page in the visitor's language: the one
  they picked with the nav globe (the `lang` cookie), or else the first
  language their browser asks for. A `lang=en` cookie keeps them on English.

  These are redirect rules rather than code, so Vercel answers them in its
  router and no function runs (a proxy.ts did this before and spent the
  Hobby plan's Fluid Active CPU on every page request and prefetch).
  Only the browser's first language is read: "zh-TW" or "it, ja" stay English.
*/
const i18n = readFileSync(new URL('./lib/i18n.ts', import.meta.url), 'utf8');
const listOf = (name) =>
  JSON.parse(i18n.match(new RegExp(`${name} = (\\[[^\\]]*\\])`, 's'))[1].replace(/'/g, '"').replace(/,\s*\]/, ']'));
const OTHER_LANGS = listOf('LANGS').filter((l) => l !== 'en');
const PAGES = listOf('LOCALIZED').filter((p) => p !== '/').map((p) => p.slice(1));

const ANY_LANG = `(?:en|${OTHER_LANGS.join('|')})`;
const CHOSEN = { type: 'cookie', key: 'lang', value: `(?<lang>${OTHER_LANGS.join('|')})` };
// The first tag of Accept-Language, e.g. "ja-JP,ja;q=0.9,en;q=0.8". Traditional Chinese has no match.
const BROWSER = {
  type: 'header',
  key: 'accept-language',
  value: `\\s*(?<lang>${OTHER_LANGS.map((l) => (l === 'zh' ? 'zh(?!-(?:[Hh]ant|TW|tw|HK|hk|MO|mo))' : l)).join('|')})(?:-[^,;]*)?(?:[,;].*)?`,
};
const languageRedirects = [
  { has: [CHOSEN] },
  { has: [BROWSER], missing: [{ type: 'cookie', key: 'lang', value: ANY_LANG }] },
].flatMap((when) => [
  { source: '/', destination: '/:lang', permanent: false, ...when },
  { source: `/:page(${PAGES.join('|')})`, destination: '/:lang/:page', permanent: false, ...when },
]);

// The minified stylesheet and the font rules scripts/main-css.mjs wrote before the build, for app/layout.tsx.
// Passed in here because a page rendered on request has no public/ folder to read.
const built = process.env.NODE_ENV === 'production' && existsSync('public/css');

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: built ? {
    MAIN_CSS: `/css/${readdirSync('public/css').find((f) => f.startsWith('main.'))}`,
    FONT_FACES: readFileSync('public/css/fonts.css', 'utf8'),
  } : {},
  async redirects() {
    return [
      ...languageRedirects,
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/captain-spotify', destination: '/captainspotify', permanent: true },
      { source: '/tab5-spotify', destination: '/tab5spotify', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/credits.html', destination: '/credits', permanent: true },
      { source: '/photography.html', destination: '/photography', permanent: true },
      { source: '/homelab.html', destination: '/homelab', permanent: true },
      { source: '/portfolio.html', destination: '/#projects', permanent: true },
      { source: '/portfolio', destination: '/#projects', permanent: true },
      { source: '/Brolocator.html', destination: '/brolocator', permanent: true },
      { source: '/ProjectJune.html', destination: '/project-june', permanent: true },
      { source: '/csdp.html', destination: '/csdp', permanent: true },
      { source: '/pandus.html', destination: '/pandus', permanent: true },
      { source: '/elecf.html', destination: '/elecf', permanent: true },
      { source: '/comingsoon.html', destination: '/comingsoon', permanent: true },
    ];
  },
};

export default nextConfig;
