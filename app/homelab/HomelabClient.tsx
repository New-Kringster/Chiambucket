'use client';
import { useEffect, useRef, useState, type RefObject } from 'react';
import './homelab.css';
import { CATEGORIES, MACHINES, SERVICES, type Category, type MachineId, type Service } from './data';
import Constellation from './Constellation';
import Run from './Run';
import Fleet from './Fleet';
import ServiceModal from './ServiceModal';
import Pic from './Pic';
import { sans } from './font';
import { IcGitHub } from '../../components/Icons';
import type { HomelabCopy } from './_copy/en';
import { HomelabCopyProvider } from './_copy/context';
import { whenIdle } from '@/lib/idle';

/* ── live status of the public services, shown in their dialogs: asked for once
      the page has settled and the reader is near the services (`wall`) ── */
type StatusMap = Record<string, 'up' | 'down'>;
function useStatus(wall: RefObject<HTMLElement | null>) {
  const [status, setStatus] = useState<StatusMap>({});
  useEffect(() => {
    // Checks again every 5 minutes (the route's cache), and only while the tab
    // is visible, so a forgotten tab doesn't run the server function all month.
    let alive = true;
    let id: ReturnType<typeof setInterval> | undefined;
    let cancel = () => {};
    const load = () => {
      if (document.hidden) return;
      fetch('/api/homelab-status')
        .then((r) => r.json())
        .then((d) => { if (alive) setStatus(d.services || {}); })
        .catch(() => {});
    };
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      cancel = whenIdle(() => {
        load();
        id = setInterval(load, 5 * 60000);
        document.addEventListener('visibilitychange', load);
      });
    }, { rootMargin: '50% 0px' });
    if (wall.current) near.observe(wall.current);
    return () => { alive = false; near.disconnect(); cancel(); clearInterval(id); document.removeEventListener('visibilitychange', load); };
  }, [wall]);
  return status;
}

function Aquarium({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let stop: (() => void) | undefined;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import('./aquarium').then(({ aquarium }) => {
        if (!disposed && canvas.getContext('2d')) stop = aquarium(canvas);
      });
    }, { rootMargin: '500px' });
    near.observe(canvas);
    return () => { disposed = true; near.disconnect(); stop?.(); };
  }, []);
  return (
    <button className="hx-sea" type="button" aria-label={label} title={label}>
      <canvas ref={ref} />
    </button>
  );
}

/* The page's words come from the server page (./_copy) for its language. */
export default function HomelabClient({ copy }: { copy: HomelabCopy }) {
  return (
    <HomelabCopyProvider value={copy}>
      <HomelabBody c={copy} />
    </HomelabCopyProvider>
  );
}

function HomelabBody({ c }: { c: HomelabCopy }) {
  const wall = useRef<HTMLElement>(null);
  const status = useStatus(wall);
  const [machine, setMachine] = useState<MachineId | null>(null);
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const categories = ['all', ...CATEGORIES] as const;
  const [openService, setOpenService] = useState<Service | null>(null);

  return (
    <main className={`hx ${sans.variable}`}>
      <header className="hx-hero hx-wrap">
        <div className="hx-intro">
          <h1>{c.hero.title}</h1>
          <p>{c.hero.sub}</p>
          <div className="hx-jumps">
            <a href="#machines" onClick={() => setMachine(null)}>{c.machines.title}</a>
            <a href="#map">{c.core.title}</a>
            <a href="#stack">{c.stack.tag}</a>
          </div>
        </div>
        <div className="hx-exploded">
          {MACHINES.filter(m => m.id === 'agents' || m.id === 'newmain' || m.id === 'caca').map(m => (
            <a key={m.id} className={`hx-part hx-part-${m.id}`} href="#machines" onClick={() => setMachine(m.id)}>
              <Pic src={m.photo!} first fetchPriority={m.id === 'newmain' ? 'high' : undefined}
                sizes={m.id === 'caca' ? '(max-width: 820px) 110px, min(24vh, 17vw)' : '(max-width: 820px) 160px, min(60vh, 42vw)'} />
              <span>{c.machines.items[m.id].name}</span>
            </a>
          ))}
        </div>
      </header>

      <Fleet selected={machine} onSelect={setMachine} />
      <Constellation />
      <Run />

      {/* ════════════ The services: a wall of them ════════════ */}
      <section className="hx-band" id="stack" ref={wall}>
        <div className="hx-wrap">
          <h2 className="hx-h2">{c.stack.title}</h2>
          <p className="hx-sub"><span className="hx-trace" aria-hidden="true" />{c.stack.lead}</p>
          <div className="hx-options" role="group" aria-label={c.stack.filterLabel}>
            {categories.map(key => (
              <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {c.stack.categories[key]}
              </button>
            ))}
          </div>
          <div className="hx-wall">
            {SERVICES.filter(s => filter === 'all' || s.category === filter).map((s) => (
              <button key={s.id} type="button" className="hx-tile" onClick={() => setOpenService(s)}>
                <span className="hx-tile-ico"><Pic src={s.icon} sizes="30px" style={s.iconRound ? { borderRadius: '22%' } : undefined} /></span>
                <span className="hx-tile-name">{s.name}</span>
                <span className="hx-tile-cat">{c.stack.categories[s.category]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════ Shebang Tubs ════════════ */}
      <section className="hx-tubs" id="tubs" aria-labelledby="tubs-title">
        <div className="hx-wrap hx-tubs-intro">
          <div>
            <h2 id="tubs-title">
              <Pic src="/images/homelab/tubs/wordmark.png" sizes="(max-width: 820px) 66vw, 490px" alt={c.tubs.title} />
            </h2>
            <p className="hx-tubs-lead">{c.tubs.lead}</p>
            <p className="hx-tubs-status">{c.tubs.status}</p>
          </div>
          <div>
            <p className="hx-tubs-p"><strong>{c.tubs.opening}</strong> {c.tubs.body}</p>
            <p className="hx-tubs-p">{c.tubs.contribution}</p>
            <span className="hx-source" role="link" aria-disabled="true">
              <IcGitHub /> {c.tubs.source}
            </span>
          </div>
        </div>
        <Aquarium label={c.tubs.feed} />
      </section>

      <ServiceModal service={openService} status={status} onClose={() => setOpenService(null)} />
    </main>
  );
}
