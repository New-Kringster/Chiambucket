/*
  Runs before `next build` (prebuild). Writes public/mainstyle.css minified to
  public/css/main.<hash of its content>.css, which vercel.json lets browsers
  keep for good. (It has to be in public/: Vercel does not serve files added to
  .next/static after the build.)

  The @font-face rules go to public/css/fonts.css instead. app/layout.tsx puts
  them in the page itself (#first-fonts), where they stay for the whole visit:
  were they in the stylesheet too, the fonts would be asked for again when it
  arrives, and the text would flicker. next.config.mjs hands both to the layout.
*/
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import postcss from 'postcss';
import { minify, absolute } from './css-tools.mjs';

const main = readFileSync('public/mainstyle.css', 'utf8');
rmSync('public/css', { recursive: true, force: true });
mkdirSync('public/css', { recursive: true });
const name = `public/css/main.${createHash('sha256').update(main).digest('hex').slice(0, 12)}.css`;
const root = minify(postcss.parse(absolute(main, '/')));
const faces = [];
root.walkAtRules('font-face', (f) => { faces.push(f.toString()); f.remove(); });
const css = root.toString();
writeFileSync(name, css);
writeFileSync('public/css/fonts.css', faces.join(''));
console.log(`${name}: ${(css.length / 1024).toFixed(0)} KB, was ${(main.length / 1024).toFixed(0)} KB`);
