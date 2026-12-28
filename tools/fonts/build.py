#!/usr/bin/env python3
"""
Builds the site's web fonts (public/fonts/*-v2.woff2) from the full files in tools/fonts/src.

Every face is cut into small files that a page fetches by unicode-range:
  <name>        what English pages show (ASCII and the site's punctuation)
  <name>-ext    accents for German, French, Spanish and Dutch, and rare symbols
  <name>-cyr    Russian, for the faces that have it
Variable axes are fixed at, or limited to, what the CSS uses. Hinting and unused layout features go.

It also prints the @font-face rules, with a fallback face per family: the phone's own Arial, Roboto
or Times, scaled to the same width and line height, so text does not move when the web font arrives.
The rules live at the top of public/mainstyle.css (and in app/homelab/homelab.css for
Archivo, which only the end of that page uses).

  uv venv v && uv pip install -p v fonttools brotli && v/bin/python tools/fonts/build.py

/fonts/* is cached for a year, so a changed file needs a new name: raise V.
If the copy gains a character no file covers, add it to EXT (the script lists what is missing).
"""
import collections, glob, io, os, re, sys
from concurrent.futures import ProcessPoolExecutor
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

V = 'v2'
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SRC, OUT = HERE + '/src/', ROOT + '/public/fonts/'

ASCII = set(range(0x20, 0x7F))
PUNCT = {ord(c) for c in '\u00a0©°·×‘’“”•…–—−‹›←↑→↓³'}
RARE = {ord(c) for c in '#$*<=>[\\]^_`{|}~'}
TEXT = (ASCII - RARE) | PUNCT | {ord('_'), ord('~')}  # "M5_Hardware", "~2 s"
EXT = set(range(0xA1, 0x100)) | {ord(c) for c in 'ŒœŸẞ‚„‑‐€™Σ▶\u2009\u200a\u202f'}
CYR = set(range(0x400, 0x460)) | {0x2116}

# name, source, axes, css family, css descriptors, base characters
# A face with no font-weight descriptor uses its file's own weights, so its wght axis must span every
# weight the CSS asks for: one fixed at 400 would be drawn with a smeared, synthetic bold.
FACES = [
    ('dm-sans', 'DMSans.woff2', {'wght': (400, 800), 'opsz': (9, 24)}, 'dmsans', '', TEXT | {ord(c) for c in '>[]{}çñ'}),
    ('inter', 'Inter.woff2', {'wght': (400, 700), 'opsz': 14}, 'inter', '', (ASCII - RARE) | PUNCT),
    ('oswald', 'Oswald-Regular.woff2', None, 'oswaldreg', '', ASCII | PUNCT),
    ('oswald-bold', 'Oswald-Bold.woff2', None, 'oswaldbold', '', (ASCII - RARE) | PUNCT),
    ('gatuzo', 'gcreg.woff2', None, 'gcreg', '', ASCII | PUNCT),
    ('degular-thin', 'DegularDemo-Thin.woff2', None, 'ddt', '', ASCII | PUNCT),
    ('monda', 'monda.woff2', {'wght': 400}, 'monda', '', (ASCII - RARE) | PUNCT),
    ('figtree', 'figtree-latin.woff2', None, 'figtree', 'font-weight: 300 900', TEXT | {ord('|')}),
    ('newsreader-italic', 'newsreader-italic-latin.woff2', None, 'newsreader', 'font-style: italic; font-weight: 400', (ASCII - RARE) | PUNCT),
    # the one word BeadReader's cover sets in it, so that page does not fetch the whole face
    ('newsreader-reader', 'newsreader-italic-latin.woff2', None, 'newsreader title', 'font-style: italic; font-weight: 400', {ord(c) for c in 'Reader'}),
    ('nunito', 'nunito-latin-var.woff2', None, 'nunito', 'font-weight: 500 900', TEXT),
    ('manrope', 'manrope-normal-2.woff2', {'wght': (400, 700)}, 'Manrope', 'font-weight: 400 700', TEXT | {ord(c) for c in '<=>'}),
    ('libre-baskerville-400', 'libre-baskerville-400.ttf', None, 'Libre Baskerville', 'font-weight: 400', (ASCII - RARE) | PUNCT),
    # its only text is "ESP32-S3" in the PCB chapter; anything else it is ever given is in -ext
    ('libre-baskerville-700', 'libre-baskerville-700.ttf', None, 'Libre Baskerville', 'font-weight: 700', {ord(c) for c in 'ESP32-'}),
    ('archivo', 'Archivo-latin.woff2', {'wght': (400, 800)}, 'Tubs Archivo', 'font-weight: 400 800', (ASCII - RARE) | PUNCT),
]
FEATURES = ['kern', 'ccmp', 'locl', 'mark', 'mkmk', 'liga', 'clig', 'calt', 'rlig', 'rclt', 'rvrn', 'tnum']


def cut(src, chars, axes):
    f = TTFont(SRC + src, recalcTimestamp=False)  # the same input gives the same file
    o = subset.Options()
    o.hinting = False
    o.layout_features = FEATURES
    o.name_IDs = [1, 2]
    o.glyph_names = False
    o.drop_tables += ['DSIG']
    s = subset.Subsetter(o)
    s.populate(unicodes=chars)
    s.subset(f)
    if axes:  # after subsetting: the instancer then has only the kept glyphs to work through
        b = io.BytesIO(); f.flavor = None; f.save(b); b.seek(0)
        f = instancer.instantiateVariableFont(TTFont(b, recalcTimestamp=False), axes)
        for t in ('STAT', 'MVAR'):
            if t in f and 'fvar' not in f: del f[t]
    return f


def ranges(chars, unused=lambda c: False):
    out, run = [], []
    for c in sorted(chars):
        if run and all(map(unused, range(run[-1] + 1, c))): run.append(c)
        else: run = [c]; out.append(run)
    return ', '.join(f'U+{r[0]:X}' + (f'-{r[-1]:X}' if len(r) > 1 else '') for r in out)


# ── The phone's own font, shown until a web font arrives ──
# Each is scaled so that the site's titles and leads take the same lines before and after the swap. The scales
# were measured: every English page was laid out at nine phone widths (360 to 440 px) in its web fonts and then
# with a range of scales, and the scale kept is the one with the fewest first-screen lines that differ.
# The two title faces (oswald-bold with gatuzo inside it) were fitted together, by where each title breaks.
# iPhones and Macs have Arial, Android has only Roboto; a local() font that is missing is skipped.
NAMES = {
    'Roboto': ['Roboto', 'Roboto-Regular'],
    'Arial': ['Arial', 'ArialMT', 'Liberation Sans'],
    'Arial Bold': ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold'],
    'Times': ['Times New Roman', 'TimesNewRomanPSMT', 'Liberation Serif'],
    'Times Bold': ['Times New Roman Bold', 'TimesNewRomanPS-BoldMT', 'Liberation Serif Bold'],
    'Times Italic': ['Times New Roman Italic', 'TimesNewRomanPS-ItalicMT', 'Liberation Serif Italic'],
    'Noto Serif': ['Noto Serif'], 'Noto Serif Bold': ['Noto Serif Bold'], 'Noto Serif Italic': ['Noto Serif Italic'],
}
# name: {weights: {font: scale in %}}; of the fonts a phone has, the last one listed is used.
# A variable face has a stand-in for each half of its weights, so that bold text waits in a bold font. They are in
# a family of their own ('figtree fallback'), named after the face in the stacks.
FIT = {
    'dm-sans': {'100 599': {'Roboto': 105.2, 'Arial': 104.9}, '600 900': {'Roboto': 107.7, 'Arial Bold': 100.6}},
    'inter': {'100 599': {'Roboto': 108.6, 'Arial': 104.9}, '600 900': {'Roboto': 108.5, 'Arial Bold': 100.4}},
    'oswald': {'': {'Roboto': 81.3, 'Arial': 80.8}},
    'oswald-bold': {'': {'Roboto': 94.5, 'Arial Bold': 86}},
    'gatuzo': {'': {'Roboto': 111, 'Arial Bold': 107}},
    'degular-thin': {'': {'Roboto': 91.4, 'Arial': 94.6}},
    'monda': {'': {'Roboto': 112, 'Arial': 106.6}},
    'figtree': {'300 599': {'Roboto': 101.5, 'Arial': 101.2}, '600 900': {'Roboto': 106.8, 'Arial Bold': 97}},
    'newsreader-italic': {'': {'Noto Serif Italic': 82.7, 'Times Italic': 95.6}},
    'newsreader-reader': {'': {'Noto Serif Italic': 82.7, 'Times Italic': 95.6}},
    'nunito': {'500 599': {'Roboto': 102.3, 'Arial': 101.7}, '600 900': {'Roboto': 105.4, 'Arial Bold': 98.5}},
    'manrope': {'400 599': {'Roboto': 103.9, 'Arial': 105.6}, '600 700': {'Roboto': 105.4, 'Arial Bold': 98}},
    'libre-baskerville-400': {'': {'Noto Serif': 107.2, 'Times': 127.7}},
    'libre-baskerville-700': {'': {'Noto Serif Bold': 103.3, 'Times Bold': 122.9}},
    'archivo': {'400 599': {'Roboto': 98.8, 'Arial': 98.4}, '600 800': {'Roboto': 104.4, 'Arial Bold': 97.3}},
}
# Characters a face lacks (Russian, some arrows) go to the next family in the stack. next/font put this one there
# when it served these faces: Arial at one size for every weight. Kept, so that text looks as it did; it is
# '<family> rest' in the stacks.
REST = {'figtree': (99.94, 95.06, 25.02), 'newsreader': (89.08, 82.51, 29.75), 'nunito': (98.13, 103.02, 35.97)}


# These two are named alone all over the site's CSS, so their stand-ins have to be in the family itself. For that the
# web face is split too, into two rules with one file. Only for the rules in public/mainstyle.css, which are in the
# page from the start: Chrome downloads the file once per rule if it meets them after the page has loaded.
HALVES = {'dmsans', 'inter'}


def face(family, *decls):
    return f"@font-face {{ font-family: '{family}'; {'; '.join(d for d in decls if d)}; }}"


def local(font, scale, src):
    f = TTFont(SRC + src)
    up, h = f['head'].unitsPerEm, f['hhea']
    pct = lambda n: f'{n / up / scale * 1e4:.1f}'.removesuffix('.0') + '%'
    names = ', '.join(f"local('{n}')" for n in NAMES[font])
    return f'src: {names}; size-adjust: {scale}%; ascent-override: {pct(h.ascent)}; descent-override: {pct(-h.descent)}; line-gap-override: {pct(h.lineGap)}'


def job(j):
    src, chars, axes, file = j
    f = cut(src, chars, axes)
    f.flavor = 'woff2'; f.save(OUT + file)
    return file, os.path.getsize(OUT + file)


def main():
    css, covered, jobs = [], {}, []
    text = collections.Counter()  # every character in the site's source
    for d in ('app', 'components', 'lib'):
        for g in glob.glob(f'{ROOT}/{d}/**/*', recursive=True):
            if re.search(r'\.(tsx?|css)$', g): text.update(open(g, encoding='utf8').read())
    for name, src, axes, family, desc, base in FACES:
        has = set(TTFont(SRC + src).getBestCmap())
        parts = [('', base & has)]
        if not family.endswith(' title'): parts += [('-ext', (EXT | ASCII | PUNCT) & has - base), ('-cyr', CYR & has)]
        parts = [(f'{name}{suffix}-{V}.woff2', chars) for suffix, chars in parts if len(chars) > 2]
        jobs += [(src, chars, axes, file) for file, chars in parts]
        mine = set().union(*(chars for _, chars in parts))
        # the phone's font stands in only for characters the face has; gaps nobody uses are closed to keep the rule short
        stand_in = 'unicode-range: ' + ranges(mine, lambda c: chr(c) not in text)
        covered.setdefault(family, set()).update(mine)
        css.append(f'/* {family} */')
        web = lambda *d: [face(family, *d, f"src: url('/fonts/{file}') format('woff2')", 'font-display: swap', 'unicode-range: ' + ranges(chars)) for file, chars in parts]
        for weights, fonts in FIT[name].items():
            weight = weights and f'font-weight: {weights}'
            own = family if family in HALVES or not weights else family + ' fallback'
            css += [face(own, own == family and desc, weight, local(font, scale, src), stand_in) for font, scale in fonts.items()]
            if family in HALVES: css += web(weight)
        if family not in HALVES: css += web(desc)
        if name.removesuffix('-italic') in REST:
            size, up, down = REST[family]
            css.append(face(family + ' rest', f"src: local('Arial'); size-adjust: {size}%; ascent-override: {up}%; descent-override: {down}%; line-gap-override: 0%"))
    print('\n'.join(css))
    with ProcessPoolExecutor(4) as ex: sizes = dict(ex.map(job, jobs))
    for k, v in sizes.items(): print(f'{v:7d}  {k}', file=sys.stderr)
    # characters in the site's source that a face used to draw and no file covers now
    for name, src, axes, family, desc, base in FACES:
        had = TTFont(SRC + src).getBestCmap()
        lost = {c for c in text if ord(c) in had} - {chr(c) for c in covered[family]}
        if lost and 0x20 in base: print(f'not covered in {family}: {"".join(sorted(lost))}', file=sys.stderr)


if __name__ == '__main__': main()
