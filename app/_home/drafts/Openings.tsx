import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { localize, type Lang } from '@/lib/i18n';
import type { ShellCopy } from '@/lib/shell';
import { REEL_SRC } from '@/components/ProjectReel';
import type { HomeCopy } from '../_copy';
import { PROJECTS } from '../content';
import type { ReaderScene } from '../readerScene';
import type { words } from './words';
import { Arrow } from './Arrow';

type Props = { c: HomeCopy; labels: ReturnType<typeof words>; lang: Lang; t: ShellCopy };
const photos = [['01','nz'],['04','europe'],['02','china']] as const;
const portrait = (id: string) => '/images/home/gal-' + id + '.webp';
const mountain = '0,236 6,237 12,246 21,251 33,258 39,254 48,257 68,263 74,252 86,244 98,246 106,240 122,234 137,226 151,221 172,223 194,219 201,225 207,224 213,213 221,217 232,214 244,217 259,215 260,231 272,232 282,223 294,215 306,206 319,205 341,219 360,219 372,214 384,213 402,207 410,198 424,193 439,184 448,179 462,173 467,174 474,181 480,179 494,189 507,194 520,198 535,208 546,216 567,225 583,235 607,241 625,260 648,276 659,267 676,265 691,268 704,263 717,266 735,264 749,250 763,245 781,232 797,226 816,214 836,202 853,195 870,193 900,172 900,600 0,600';
function WorkLink({ t }: Pick<Props, 't'>) {
  return <a className="to-work" href="#projects">{t.work} <Arrow angle={90} /></a>;
}
function Play({ playing }: { playing: boolean }) {
  return <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={playing ? 'M5 5h5v14H5zM14 5h5v14h-5z' : 'M6 3l15 9-15 9z'} /></svg>;
}

export function Ridge({ c, t, labels, lang }: Props) {
  const [shot, setShot] = useState(0);
  const [playing, play] = useState(false);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = hero.current!;
    const paused = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (!paused.matches && scrollY < el.clientHeight * 1.2) el.style.setProperty('--rise', scrollY * .23 + 'px');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const [photo, country] = photos[shot];
  return <>
    <section className="vista" ref={hero}>
      <svg width="0" height="0" aria-hidden="true"><defs><clipPath id="ridgeline" clipPathUnits="objectBoundingBox">
        <polygon points={mountain} transform="scale(.0011111111 .0016666667)" />
      </clipPath></defs></svg>
      <div className={'vista-layer view-' + shot} key={shot}>
        <img src={portrait(photo)} alt={c.photos.albums[country]} fetchPriority="high" />
        <h1>Braven <em>Chiam</em></h1>
        {shot === 0 && <img className="ridge-mask" src={portrait(photo)} alt="" />}
      </div>
      <div className="vista-base">
        <div><p>{labels.intro}</p><WorkLink t={t} /></div>
        <div className="stills">
          <span aria-live="polite">{c.photos.albums[country]}</span>
          {photos.map(([img, place], i) => <button key={place} aria-pressed={shot === i} onClick={() => setShot(i)}>
            <img alt={c.photos.albums[place]} src={portrait(img)} /></button>)}
        </div>
      </div>
    </section>
    <section className="premiere">
      <h2>Project <em>June</em></h2>
      <div className="film">
        {playing ? <video controls playsInline autoPlay muted onEnded={() => play(false)} src="/videos/reels/june.mp4" /> :
          <><img src="/images/home/june-night.webp" loading="lazy" alt={c.projects['proj-june'].title} />
          <button aria-label={labels.play} onClick={() => play(true)}><Play playing={false} /></button></>}
      </div>
      <div><p>{c.flagships['proj-june'].lead}</p><a href={localize('/project-june',lang)}>{c.card.read} <Arrow angle={-45} /></a></div>
    </section>
  </>;
}

export function Assembly({ c, labels, t, lang }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ReaderScene | null>(null);
  const [ready, setReady] = useState(false);
  const [spread, changeSpread] = useState(87);
  const [yaw, turn] = useState(0);
  const animation = useRef(0);
  function aim(next: number) {
    cancelAnimationFrame(animation.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return changeSpread(next);
    const when = performance.now();
    const tick = (time: number) => {
      const step = Math.max(0, Math.min(1, (time - when) / 580));
      changeSpread(Math.round(spread + (next - spread) * (1 - (1 - step) ** 3)));
      if (step < 1) animation.current = requestAnimationFrame(tick);
    };
    animation.current = requestAnimationFrame(tick);
  }
  const drag = useRef<number | null>(null);
  useEffect(() => {
    const el = host.current!;
    let gone = false;
    const observer = new ResizeObserver(() => scene.current?.resize());
    import('../readerScene').then(async m => {
      if (gone) return;
      const s = await m.createReaderScene(el, { compact: false });
      if (gone) return s.dispose();
      scene.current = s;
      s.inspect(.87, 0);
      observer.observe(el);
      setReady(true);
    }).catch(() => { /* Keep the prerendered assembly on browsers without WebGL. */ });
    return () => { gone = true; cancelAnimationFrame(animation.current); observer.disconnect(); scene.current?.dispose(); scene.current = null; };
  }, []);
  useEffect(() => scene.current?.inspect(spread / 100, yaw), [spread, yaw]);
  return <section className="drawing">
    <div className="typeplate">
      <h1>Braven <br />Chiam<span aria-hidden="true">.</span></h1>
      <p>{labels.intro}</p>
      <WorkLink t={t} />
    </div>
    <div className="viewer">
      <div className="model">
        {!ready && <img src="/images/home/assembly.webp" alt={c.projects['proj-waterslop'].title} />}
        <div ref={host} className="cad" role="slider" tabIndex={ready ? 0 : -1} aria-hidden={!ready} aria-label={labels.rotate}
          aria-valuemin={0} aria-valuemax={359} aria-valuenow={((Math.round(yaw * 180 / Math.PI) % 360) + 360) % 360}
          onPointerDown={e => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onLostPointerCapture={() => { drag.current = null; }}
          onPointerMove={e => { if (drag.current !== null) {
            const delta = e.clientX - drag.current;
            drag.current = e.clientX;
            turn(y => y + delta * .013);
          } }}
          onKeyDown={e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault(); turn(y => y + (e.key === 'ArrowRight' ? 1 : -1) * Math.PI / 12);
            }
          }} />
        <i /><i /><i /><i />
        {ready && <button className="home-view" aria-label={labels.reset} onClick={() => { turn(0); aim(87); }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 11a8 8 0 1 1 1 5M4 4v7h7" /></svg></button>}
      </div>
      <div className="object-tag"><a href={localize('/waterslop',lang)}>OCR Reader <Arrow angle={-45} /></a>{ready && <span>{labels.rotate}</span>}</div>
      {ready && <div className="track">
        <button onClick={() => aim(0)}>{labels.assemble}</button>
        <input type="range" value={spread} aria-label={labels.explode} onChange={e => { cancelAnimationFrame(animation.current); changeSpread(+e.target.value); }} />
        <button onClick={() => aim(100)}>{labels.explode}</button>
      </div>}
    </div>
  </section>;
}

const channels = ['proj-pip','proj-june','proj-waterslop','proj-lidar','proj-pantry','proj-beadreader']
  .map(id => PROJECTS.find(p => p.id === id)!);

export function Tuner({ c, labels, t, lang }: Props) {
  const [position, set] = useState(0);
  const [playing, play] = useState(false);
  const start = useRef<{ x: number; y: number; initial: number; angle: number; total: number } | null>(null);
  function angle(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  }
  const index = (position % channels.length + channels.length) % channels.length;
  const item = channels[index], title = c.projects[item.id].title;
  function tune(n: number) { play(false); set(n); }
  return <section className="radio">
    <div className="typeplate">
      <h1>Braven <br />Chiam<svg viewBox="0 0 80 80" aria-hidden="true">{Array.from({length:12}, (_,i) =>
        <path key={i} fill="currentColor" transform={`rotate(${i * 30} 40 40)`} d="M34 1h12l-4 40h-4Z" />)}</svg></h1>
      <p>{labels.intro}</p><WorkLink t={t} />
    </div>
    <div className="instrument">
      <div className="case">
        <div className="engraved"><img src="/images/logo.webp" alt="" /><span>BC–06</span><i /></div>
        <div className="lcd">
          {playing ? <video key={item.id} autoPlay playsInline muted src={REEL_SRC[item.id] + '.mp4'} onEnded={() => play(false)} onError={() => play(false)} /> :
            <button className="signal" key={item.id} aria-label={labels.play + ' · ' + title} onClick={() => play(true)}>
              {index === 0 ? <div className="pip-sky"><img src="/images/pip/pips/poco.webp" alt="" /></div>
                : <img src={item.id === 'proj-june' ? '/images/home/june-night.webp' : item.img} alt="" />}
            </button>}
          {!playing && <div className="channel">CH 0{index + 1}<span aria-hidden="true" /></div>}
        </div>
        <div className="controls">
          <div className="transport">
            <a aria-live="polite" href={localize(item.url!, lang)}>{title} <Arrow angle={-45} /></a>
            <div>
              <button aria-label={labels.prev} onClick={() => tune(position - 1)}><Arrow angle={180} /></button>
              <button aria-label={labels.next} onClick={() => tune(position + 1)}><Arrow /></button>
              <button aria-label={playing ? labels.stop : labels.play} onClick={() => play(!playing)}><Play playing={playing} /></button>
            </div>
          </div>
          <div className="graduations">
            <div className="dial" role="slider" tabIndex={0} aria-label={labels.dial} aria-valuetext={title}
              aria-valuemin={1} aria-valuemax={channels.length} aria-valuenow={index + 1}
              onKeyDown={e => {
                const steps: Record<string, number> = {
                  ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1,
                  Home: -index, End: channels.length - index - 1,
                };
                if (Object.hasOwn(steps, e.key)) {
                  e.preventDefault();
                  tune(position + steps[e.key]);
                }
              }}
              onPointerDown={e => {
                e.preventDefault(); e.currentTarget.focus();
                start.current = { x: e.clientX, y: e.clientY, initial: position, angle: angle(e), total: 0 };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={e => {
                const from = start.current;
                if (from) {
                  const next = angle(e);
                  const delta = next - from.angle;
                  from.total += Math.atan2(Math.sin(delta), Math.cos(delta));
                  from.angle = next;
                  const n = from.initial + Math.round(from.total * channels.length / (Math.PI * 2));
                  if (n !== position) tune(n);
                }
              }}
              onPointerUp={e => {
                const from = start.current;
                if (from && Math.abs(from.total) < .3 && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 6) tune(position + 1);
                start.current = null;
              }}
              onLostPointerCapture={() => { start.current = null; }} />
            <div className="knob" style={{ '--angle': (position * 60 - 30) + 'deg' } as CSSProperties}><b /></div>
          </div>
        </div>
        <div className="grill" />
      </div>
      <p>{labels.tune}</p>
    </div>
  </section>;
}
