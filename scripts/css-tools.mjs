/* Shared by main-css.mjs (prebuild) and first-paint.mjs (postbuild). */
import { posix } from 'node:path';

const squeeze = (v) => v.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ',').trim();
/** drops comments and spare spaces from a parsed stylesheet */
export function minify(root) {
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
/** turns relative url()s into absolute ones, so the rules work wherever they are served from */
export const absolute = (css, base) => css.replace(/url\((["']?)(?!data:|https?:|\/|#)([^"')]+)\1\)/g, (_, q, u) => `url(${q}${posix.join(base, u)}${q})`);
