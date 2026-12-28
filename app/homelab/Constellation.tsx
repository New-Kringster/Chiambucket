'use client';
import { useEffect, useRef, useState } from 'react';
import { CORE_PHOTO, NODES, type MapNode, type NodeId } from './data';
import { useHomelabCopy } from './_copy/context';
import { IcGitHub } from '../../components/Icons';
import Pic from './Pic';

/** A system's mark where it has no photo. */
export function Glyph({ id }: { id: NodeId }) {
  if (id === 'npm') return <Pic src="/images/npm-icon.webp" sizes="24px" />;
  if (id === 'cloudflare') return <Pic src="/images/cloudflare-icon.webp" sizes="24px" />;
  if (id === 'github') return <IcGitHub />;
  if (id === 'vercel') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 22 20H2Z" fill="currentColor" /></svg>;
  if (id === 'unifi') return <Pic className="hx-unifi" src="/images/homelab/unifi.jpg" sizes="24px" />;
  if (id === 'shebang') return <Pic className="hx-shebang" src="/images/homelab/shebang.svg" sizes="36px" />;
  return null;
}

export default function Constellation() {
  const c = useHomelabCopy();
  const [sel, setSel] = useState<NodeId | null>(null);
  const details = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (sel) details.current?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  const name = (n: MapNode) => n.name ?? c.core.proxmoxName;
  const shown = sel ? NODES.find((n) => n.id === sel)! : null;

  // The SVG and buttons share a percentage grid, with hardware on the left.
  const sides = [NODES.filter(n => n.group === 'machines'), NODES.filter(n => n.group !== 'machines')];
  const points = sides.flatMap((nodes, side) => nodes.map((node, i) => ({
    node, x: side ? 82 : 18, y: (i + 0.5) * 100 / nodes.length,
  })));

  return (
    <section className="hx-wrap hx-map" id="map" aria-labelledby="hx-map-title">
      <h2 className="hx-h2" id="hx-map-title">{c.core.title}</h2>
      <p className="hx-run-lead">{c.core.lead}</p>
      <div className="hx-network" role="group" aria-label={c.core.mapLabel}>
        <svg className="hx-net" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {points.map(({ node, x, y }) => (
            <g key={node.id} className={node.id === sel ? 'on' : node.planned ? 'planned' : ''}>
              <path d={`M50 50 L${x} ${y}`} />
            </g>
          ))}
        </svg>
        <div className="hx-core-node">
          <Pic src={CORE_PHOTO} sizes="(max-width: 820px) 30vw, 27vw" />
          <span>braven-agents</span>
        </div>
        {points.map(({ node: n, x, y }) => (
          <button
            key={n.id}
            type="button"
            className={`hx-sys${n.group === 'machines' ? ' left' : ''}${n.planned ? ' is-planned' : ''}${sel === n.id ? ' is-on' : ''}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-pressed={sel === n.id}
            onClick={() => setSel(sel === n.id ? null : n.id)}
          >
            <span className="hx-sys-pic" aria-hidden="true">
              {n.photo ? <Pic src={n.photo} sizes="46px" /> : n.planned ? <i className="hx-sys-dash" /> : <Glyph id={n.id} />}
            </span>
            <span className="hx-sys-text">
              <span className="hx-sys-name">{name(n)}</span>
              <span className="hx-sys-role">{n.planned ? c.core.planned : c.core.nodes[n.id].role}</span>
            </span>
          </button>
        ))}
      </div>
      <div ref={details} className="hx-net-card" aria-live="polite">
        {shown ? (
          <>
            <span className="hx-net-card-tag">{name(shown)} <em>{shown.planned ? c.core.planned : c.core.nodes[shown.id].via}</em></span>
            <ul>{c.core.nodes[shown.id].does.map((d) => <li key={d}>{d}</li>)}</ul>
          </>
        ) : (
          <>
            <p>{c.core.coreRole}</p>
            <span className="hx-net-card-hint">{c.core.hint}</span>
          </>
        )}
      </div>
    </section>
  );
}
