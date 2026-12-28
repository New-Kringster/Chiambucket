// Makes the phone versions of the site's clips, next to the originals (components/clips.ts picks them):
//   <name>.m.mp4      H.264 High, for iPhones without an AV1 decoder
//   <name>.m.av1.mp4  AV1, for everything else (and iPhones that have one), smaller again
// Each row: the clip, its width on phones, and the KB each version should weigh. A clip over that is encoded again a
// little softer, but never past SOFTEST: beyond it roads turn to patches and the LiDAR points vanish, so a few clips
// stay over (they say so). Existing files are kept: give a changed clip a new name, since browsers keep media for a day or more.
//   node scripts/gen-clips.mjs [name filter] [--force]
// `--check` fails when a clip in the list has no phone copies.
import { spawn } from 'node:child_process';
import { existsSync, statSync, rmSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const NOISE = 'hqdn3d=1.2:1.2:5:5';   // camera footage: a light denoise the eye can't see at this size
const SOFTEST = { h264: 32, av1: 50 };
const film = (n, w = 480, vf = NOISE) => [`videos/reels/${n}`, w, 150, 135, vf, 24];   // the summary clips on the project cards
const ROWS = [
  // [clip, width, H.264 KB, AV1 KB, filter, fps, starting CRFs [h264, av1]]
  film('ocr-reader', 560, null), film('pip', 640, null), film('beadreader', 640, null),
  ['videos/reels/lidar', 480, 400, 330, null, 24, [29, 45]],   // any softer and the scan's points go missing
  ...['june', 'pantry', 'ruler', 'captainspotify', 'cad-mouse', 'self-balancing-core', 'lumen', 'ema'].map((n) => film(n)),
  ...['m-asleep', 'm-happy', 'm-listen', 'm-talk', 'm-think', 'm-wake', 'o-gold', 'o-lime', 'o-orange', 'o-pink', 'o-violet'].map((n) => [`videos/pip/${n}`, 528, 130, 110]),
  ...['ask', 'control', 'devring', 'drawer', 'newpip', 'point', 'switch', 'tictactoe'].map((n) => [`videos/pip/${n}`, 960, 200, 160]),
  ['videos/pip/cursor', 640, 260, 200], ['videos/pip/crew', 1200, 200, 160], ['videos/pip/props', 1120, 180, 150],
  ['videos/pip/pip-layer', 1120, 200, 160],
  ...['album', 'lyrics', 'queue'].map((n) => [`videos/captainspotify/${n}`, 480, 90, 70]),
  ['videos/captainspotify/lyrics-live', 640, 220, 180, NOISE], ['videos/captainspotify/queue-live', 640, 220, 180, NOISE],
  ...['lyrics-brutal', 'lyrics-classic', 'lyrics-mix'].map((n) => [`videos/tab5spotify/${n}`, 720, 130, 100]), ['videos/tab5spotify/lyrics-styles', 960, 200, 180],
  ['videos/pantry/scan', 480, 200, 160, NOISE], ['videos/pantry/swipe', 480, 130, 100, NOISE],
  ...['center', 'left', 'right'].flatMap((n) => [[`videos/rover-${n}-day`, 640, 260, 200, NOISE, 30], [`videos/rover-${n}-night`, 640, 200, 160, NOISE, 30]]),
  ...[4, 6, 8, 10, 20, 21].map((n) => [`images/ProjJune${n}`, 720, 200, 170, NOISE]),
  ['images/csdp3', 480, 180, 140, NOISE], ['images/csdp4', 560, 220, 180, NOISE], ['images/pandus7', 720, 90, 70],
  ['images/index-photos-gif', 480, 400, 280], ['images/Davinci-showcase', 480, 400, 280],
  // the demos: loaded only on a tap, so they keep a steady quality instead of a fixed weight
  ['videos/pantry/demo', 540, 7000, 5000, NOISE, 30, [28, 44]], ['videos/scroll-ruler/demo', 540, 3500, 2500, NOISE, 30, [28, 44]],
  ['videos/self-balancing-core/demo', 540, 3500, 2500, NOISE, 30, [28, 44]], ['videos/cad-mouse/demo', 540, 1600, 1200, NOISE, 30, [28, 44]],
  ['videos/stackchan-lidar/demo', 854, 4500, 3200, NOISE, 30, [28, 44]], ['videos/lumen-demo', 854, 5500, 4000, NOISE, 30, [28, 44]],
];

// clips whose AV1 copy came out no smaller have none
const plain = readFileSync('components/clips.ts', 'utf8').match(/H264_ONLY = \[(.*?)\]/s)[1];
const kinds = (clip) => (plain.includes(`'/${clip}'`) ? ['h264'] : ['h264', 'av1']);
const copy = (clip, kind) => `public/${clip}.m${kind === 'av1' ? '.av1' : ''}.mp4`;

const TMP = 'node_modules/.cache/clips';   // on disk: /tmp can be memory
mkdirSync(TMP, { recursive: true });
const args = process.argv.slice(2), force = args.includes('--force'), only = args.find((a) => !a.startsWith('--'));
if (args.includes('--check')) {
  const missing = ROWS.flatMap(([c]) => kinds(c).map((k) => copy(c, k))).filter((f) => !existsSync(f));
  if (missing.length) { console.error('Clips without phone copies, run `node scripts/gen-clips.mjs`:\n  ' + missing.join('\n  ')); process.exit(1); }
  process.exit(0);
}
const run = (a) => new Promise((ok, no) => {
  const p = spawn('nice', ['ffmpeg', '-v', 'error', '-y', '-threads', '2', ...a], { stdio: ['ignore', 'ignore', 'pipe'] });
  let e = ''; p.stderr.on('data', (d) => { e += d; }); p.on('close', (c) => (c ? no(new Error(e.slice(-400))) : ok()));
});
const probe = (f, s, e) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', s, '-show_entries', `stream=${e}`, '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim();
const kb = (f) => statSync(f).size / 1024;

async function encode([clip, w, capH, capA, vf, fps, crfs = [27, 42]], kind) {
  const src = `public/${clip}.mp4`, out = copy(clip, kind);
  if (existsSync(out) && !force) return null;
  const audio = probe(src, 'a', 'codec_name') !== '';
  const cap = kind === 'av1' ? capA : capH, max = Math.max(SOFTEST[kind], crfs[kind === 'av1' ? 1 : 0]);
  let crf = crfs[kind === 'av1' ? 1 : 0], size = 0, tries = 0;
  const tmp = join(TMP, `clip-${process.pid}-${clip.replace(/\W/g, '_')}-${kind}.mp4`);
  for (;;) {
    const filter = [vf, `scale=${w}:-2:flags=lanczos:out_range=tv`, fps && `fps=${fps}`, 'format=yuv420p'].filter(Boolean).join(',');
    await run(['-i', src, '-vf', filter, '-map', '0:v:0', ...(audio ? ['-map', '0:a:0', '-c:a', 'aac', '-b:a', '64k', '-ac', '1'] : ['-an']), '-map_metadata', '-1',
      ...(kind === 'av1'
        ? ['-c:v', 'libsvtav1', '-preset', '4', '-crf', String(crf), '-g', '300', '-svtav1-params', 'lp=2:tune=0:scd=1']
        : ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slower', '-crf', String(crf), '-g', '300', ...(/lidar/.test(clip) ? ['-x264-params', 'chroma-qp-offset=-8'] : [])]),   // the scan's points are a pixel or two: without this they go grey
      '-movflags', '+faststart', tmp]);
    size = kb(tmp); tries++;
    if (size <= cap || crf >= max || tries > 3) break;
    crf = Math.min(max, crf + Math.max(1, Math.round((kind === 'av1' ? 8.5 : 6.2) * Math.log2(size / cap) + 0.3)));
  }
  execFileSync('cp', [tmp, out]); rmSync(tmp);
  return `${out.replace('public/', '').padEnd(48)} ${size.toFixed(0).padStart(5)} KB  crf ${crf}  (was ${kb(src).toFixed(0)})${size > cap ? '  OVER ' + cap : ''}`;
}

const jobs = ROWS.filter((r) => !only || new RegExp(only).test(r[0])).flatMap((r) => kinds(r[0]).map((k) => [r, k]));
let i = 0;
await Promise.all(Array.from({ length: +(process.env.JOBS || 2) }, async () => { while (i < jobs.length) { const [r, k] = jobs[i++]; try { const l = await encode(r, k); if (l) console.log(l); } catch (e) { console.log('FAILED', r[0], k, e.message); } } }));
