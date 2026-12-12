'use client';
import { useEffect, useRef, useState } from 'react';
import './homelab.css';
import { CATEGORIES, MACHINES, SERVICES, type Category, type MachineId, type Service } from './data';
import Constellation from './Constellation';
import Run from './Run';
import Fleet from './Fleet';
import ServiceModal from './ServiceModal';
import { sans } from './font';
import { IcGrid, IcMail, IcGitHub } from '../../components/Icons';
import type { HomelabCopy } from './_copy/en';
import { HomelabCopyProvider } from './_copy/context';
import { localize } from '@/lib/i18n';
import { useLang } from '@/lib/useLang';

/* ── live status of the public services, shown in their dialogs ── */
type StatusMap = Record<string, 'up' | 'down'>;
function useStatus() {
  const [status, setStatus] = useState<StatusMap>({});
  useEffect(() => {
    // Checks again every 5 minutes (the route's cache), and only while the tab
    // is visible, so a forgotten tab doesn't run the server function all month.
    let alive = true;
    const load = () => {
      if (document.hidden) return;
      fetch('/api/homelab-status')
        .then((r) => r.json())
        .then((d) => { if (alive) setStatus(d.services || {}); })
        .catch(() => {});
    };
    load();
    const id = setInterval(load, 5 * 60000);
    document.addEventListener('visibilitychange', load);
    return () => { alive = false; clearInterval(id); document.removeEventListener('visibilitychange', load); };
  }, []);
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
  const lang = useLang();
  const status = useStatus();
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
              <img src={m.photo} alt="" />
              <span>{c.machines.items[m.id].name}</span>
            </a>
          ))}
        </div>
      </header>

      <Fleet selected={machine} onSelect={setMachine} />
      <Constellation />
      <Run />

      {/* ════════════ What happens without me, and what waits for me ════════════ */}
      <section className="hx-band hx-trust">
        <div className="hx-wrap hx-trust-grid">
          <div className="hx-trust-item">
            <span className="hx-tag"><i className="green" /> {c.prompt.ownTitle}</span>
            <p>{c.prompt.own}</p>
          </div>
          <div className="hx-trust-item quiet">
            <span className="hx-tag"><i className="hollow" /> {c.prompt.waitTitle}</span>
            <p>{c.prompt.wait}</p>
          </div>
        </div>
      </section>

      {/* ════════════ The services: a wall of them ════════════ */}
      <section className="hx-band" id="stack">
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
                <span className="hx-tile-ico"><img src={s.icon} alt="" style={s.iconRound ? { borderRadius: '22%' } : undefined} /></span>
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
              <img src="/images/homelab/tubs/wordmark.png" alt={c.tubs.title} loading="lazy" />
            </h2>
            <p className="hx-tubs-lead">{c.tubs.lead}</p>
            <p className="hx-tubs-status">{c.tubs.status}</p>
          </div>
          <div>
            <p className="hx-tubs-p"><strong>{c.tubs.opening}</strong> {c.tubs.body}</p>
            <p className="hx-tubs-p">{c.tubs.contribution}</p>
            <a className="hx-source" href="https://github.com/New-Kringster/shebang-tubs">
              <IcGitHub /> {c.tubs.source} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <Aquarium label={c.tubs.feed} />
        <div className="hx-wrap">
          <div className="hx-actions">
            <a className="hx-btn" href={localize('/#projects', lang)}><IcGrid /> {c.cta.projects}</a>
            <a className="hx-btn ghost" href={localize('/contact', lang)}><IcMail /> {c.cta.contact}</a>
          </div>
        </div>
      </section>

      <ServiceModal service={openService} status={status} onClose={() => setOpenService(null)} />
    </main>
  );
}
