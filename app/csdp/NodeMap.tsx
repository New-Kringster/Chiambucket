'use client';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import Swap, { useReducedMotion } from '@/components/Swap';
import { fill } from '@/lib/fill';
import type { CsdpCopy } from './_copy/en';

/* ────────────────────────────────────────────────────────────────────────
 * EMA home map: the four BeagleBone nodes around the SocketIO web server.
 *
 * Each spoke is a SocketIO link. While the map is on screen, a reading
 * travels in from every node now and then and one node is highlighted at a
 * time; clicking a node pins its detail card. "Simulate a kitchen fire" arms
 * the kitchen node, sends the alarm to the server, and the server broadcasts
 * it back so every node sounds, which is how the real system behaves.
 * ──────────────────────────────────────────────────────────────────────── */

type NodeId = 'climate' | 'bathroom' | 'kitchen' | 'intrusion';

type SpokeNode = {
  id: NodeId;
  icon: 'climate' | 'bathroom' | 'flame' | 'intrusion';
};

/* The nodes in order round the hub; their words (name, tag, facts) are copy, t.nodes[id] */
const NODES: SpokeNode[] = [
  { id: 'climate', icon: 'climate' },
  { id: 'bathroom', icon: 'bathroom' },
  { id: 'kitchen', icon: 'flame' },
  { id: 'intrusion', icon: 'intrusion' },
];

const N = NODES.length;
const FIRE: NodeId = 'kitchen';
const FIRE_I = NODES.findIndex((n) => n.id === FIRE);

/* Angle for node i, clockwise from 12 o'clock. Nodes sit on the diagonals
 * (top right first) so the node cards have room inside the square. */
const angleFor = (i: number) => 45 + (360 / N) * i;

/* ── tiny line-art icons, one per node type, plus the controller glyph ── */
function NodeGlyph({ kind }: { kind: SpokeNode['icon'] | 'controller' }) {
  switch (kind) {
    case 'climate':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M11 4.5a2 2 0 014 0v8.7a4 4 0 11-4 0V4.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M13 9.5v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="13" cy="15.5" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'bathroom':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M5 11V6.5a2.5 2.5 0 015 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="3.5" y="11" width="17" height="3.4" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 14.4c.3 2.6 1.4 4.6 3 5.7M19 14.4c-.3 2.6-1.4 4.6-3 5.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    case 'intrusion':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M12 3.5l7 2.7v4.3c0 4.5-2.9 8.2-7 9.6-4.1-1.4-7-5.1-7-9.6V6.2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.3 12l1.9 1.9 3.5-3.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'controller':
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <rect x="4" y="4.5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 19.5h8M12 15.5v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="8" cy="9" r="1.1" fill="currentColor" />
          <circle cx="12" cy="9" r="1.1" fill="currentColor" />
          <circle cx="16" cy="9" r="1.1" fill="currentColor" />
        </svg>
      );
  }
}

/* Geometry: every spoke radiates from the hub centre (50%, 50%) outward to
 * its node at RADIUS_PCT of the square's side. nodeCentre() gives the node's
 * percentage coordinates (used both to place the node button and as the
 * start point for the travelling telemetry dot); spokeRotation() gives the
 * CSS rotation that points a horizontal line from the centre at that node. */
const RADIUS_PCT = 40;
// Round to 4dp so server and client stringify identically (avoids hydration mismatch)
const r4 = (n: number) => +n.toFixed(4);
const nodeCentre = (i: number) => {
  const rad = (angleFor(i) * Math.PI) / 180;
  return { nx: r4(50 + RADIUS_PCT * Math.sin(rad)), ny: r4(50 - RADIUS_PCT * Math.cos(rad)) };
};
const spokeRotation = (i: number) => `${angleFor(i) - 90}deg`;
/* How far a dot at node i sits from the hub, as a share of the square */
const offset = (i: number, share = 1) => {
  const { nx, ny } = nodeCentre(i);
  return `translate(${r4((nx - 50) * share)}%, ${r4((ny - 50) * share)}%)`;
};
/* The longest of a set of strings, for the fire node's unseen card */
const longest = (xs: string[]) => xs.reduce((a, x) => (x.length > a.length ? x : a), '');

type AlertPhase = 'idle' | 'arming' | 'travelling' | 'received';

/* `t` is the widget's words for the page's language, from the article's copy */
export default function NodeMap({ t }: { t: CsdpCopy['nodeMap'] }) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState<NodeId>(NODES[0].id);
  const [pinned, setPinned] = useState(false);
  const [tick, setTick] = useState(0); // bumps every pulse cycle, drives the dot animation key
  const [alert, setAlert] = useState<AlertPhase>('idle');
  const alertTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const node = useMemo(() => NODES.find((n) => n.id === active) ?? NODES[0], [active]);
  const running = inView && !reduceMotion;

  /* Pause the tour and the readings while the map is off screen */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Step the highlight round the nodes until the visitor picks one */
  useEffect(() => {
    if (pinned || !running || alert !== 'idle') return;
    const t = setInterval(() => {
      setActive((cur) => {
        const i = NODES.findIndex((n) => n.id === cur);
        return NODES[(i + 1) % N].id;
      });
    }, 3400);
    return () => clearInterval(t);
  }, [pinned, running, alert]);

  /* Readings: every spoke periodically sends a dot to the server */
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setTick((p) => p + 1), 2600);
    return () => clearInterval(t);
  }, [running]);

  const selectNode = (id: NodeId) => {
    setPinned(true);
    setActive(id);
    if (alert !== 'idle') resetAlert();
  };

  const resetAlert = () => {
    alertTimers.current.forEach(clearTimeout);
    alertTimers.current = [];
    setAlert('idle');
  };

  /* Walk the kitchen node through arm, travel, broadcast, then settle */
  const simulateAlert = () => {
    resetAlert();
    setPinned(true);
    setActive(FIRE);
    setAlert('arming');
    const schedule = (fn: () => void, ms: number) => {
      alertTimers.current.push(setTimeout(fn, ms));
    };
    schedule(() => setAlert('travelling'), 650);
    schedule(() => setAlert('received'), reduceMotion ? 900 : 2050);
    schedule(() => setAlert('idle'), reduceMotion ? 3200 : 4550);
  };

  useEffect(() => () => alertTimers.current.forEach(clearTimeout), []);

  const isAlerting = alert !== 'idle';
  const allSounding = alert === 'received';
  const nodeAlarm = (id: NodeId) => (isAlerting && id === FIRE) || allSounding;

  return (
    <div ref={rootRef} className="cs-nm" data-no-zoom>
      <div className="cs-nm-inner">
        {/* ── Diagram ── */}
        <div className="cs-nm-stage">
          <div className="cs-nm-ring" aria-hidden="true" />
          <div className={`cs-nm-grid${isAlerting ? ' is-alert' : ''}`}>

            {/* Layer 1: spokes, lines radiating from the hub centre out to
                each node. Pure rotation + length, no per-node coordinates. */}
            {NODES.map((n, i) => {
              const isAlertSpoke = nodeAlarm(n.id);
              const isHotSpoke = n.id === active && !isAlerting;
              return (
                <span
                  key={`line-${n.id}`}
                  className={`cs-nm-line${isHotSpoke ? ' is-hot' : ''}${isAlertSpoke ? ' is-alarm' : ''}`}
                  style={{ '--cs-rot': spokeRotation(i) } as CSSProperties}
                  aria-hidden="true"
                />
              );
            })}

            {/* Layer 2: telemetry dots travelling node → hub. Each is a layer the
                size of the square with the dot at its centre, moved by transform. */}
            {running && NODES.map((n, i) => {
              if (isAlerting && n.id === FIRE) return null;
              return (
                <span
                  key={`pulse-${n.id}-${tick}`}
                  className={`cs-nm-pulse${n.id === active ? ' is-hot' : ''}`}
                  style={{ '--from': offset(i) } as CSSProperties}
                  aria-hidden="true"
                />
              );
            })}
            {(alert === 'travelling' || alert === 'received') && (
              <span
                className="cs-nm-pulse is-alarm"
                style={{ '--from': offset(FIRE_I), '--to': alert === 'received' ? 'none' : offset(FIRE_I, 0.1) } as CSSProperties}
                aria-hidden="true"
              />
            )}

            {/* Layer 3: controller hub, dead centre. Its subtitle crossfades
                to the alert line on arrival, no floating label to collide
                with the spoke nodes ringing it at close range. */}
            <div className={`cs-nm-hub${isAlerting ? ' is-alert' : ''}${alert === 'received' ? ' is-hit' : ''}`}>
              <span className="cs-nm-hub-ping" aria-hidden="true" />
              <span className="cs-nm-hub-icon"><NodeGlyph kind="controller" /></span>
              <span className="cs-nm-hub-label">{t.hub.label}</span>
              <span className="cs-nm-hub-sub-slot">
                <Swap id={allSounding ? 'alert' : 'idle'} ms={280}>
                  <span className={`cs-nm-hub-sub${allSounding ? ' is-alarm' : ''}`}>{allSounding ? t.hub.alarm : t.hub.idle}</span>
                </Swap>
              </span>
            </div>

            {/* Layer 4: sensor nodes, each anchored at its spoke's outer end */}
            {NODES.map((n, i) => {
              const { nx, ny } = nodeCentre(i);
              const isActive = n.id === active;
              const isFlameAlerting = nodeAlarm(n.id);
              return (
                <button
                  key={n.id}
                  type="button"
                  className={`cs-nm-node${isActive ? ' is-active' : ''}${isFlameAlerting ? ' is-alarm' : ''}`}
                  style={{ left: `${nx}%`, top: `${ny}%` }}
                  onClick={() => selectNode(n.id)}
                  onMouseEnter={() => { if (!isAlerting) { setPinned(true); setActive(n.id); } }}
                  aria-pressed={isActive}
                  aria-label={fill(isFlameAlerting ? t.nodeAriaAlarm : t.nodeAria, { name: t.nodes[n.id].name })}
                >
                  <span className="cs-nm-node-icon"><NodeGlyph kind={n.icon} /></span>
                  <span className="cs-nm-node-name">{t.nodes[n.id].name}</span>
                  <span className="cs-nm-node-tag">{isFlameAlerting ? t.alarmTag : t.nodes[n.id].short}</span>
                  {isFlameAlerting && <span className="cs-nm-node-buzz" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <p className="cs-nm-caption">{t.caption}</p>
        </div>

        {/* ── Detail panel ── */}
        <div className="cs-nm-panel">
          <div className="cs-nm-panel-head">
            <span className="cs-nm-eyebrow">{pinned ? t.eyebrow.pinned : t.eyebrow.idle}</span>
            <div className="cs-nm-tabs" role="tablist" aria-label={t.tabsAria}>
              {NODES.map((n) => (
                <button
                  key={n.id}
                  role="tab"
                  aria-selected={n.id === active}
                  className={`cs-nm-tab${n.id === active ? ' is-active' : ''}${nodeAlarm(n.id) ? ' is-alarm' : ''}`}
                  onClick={() => selectNode(n.id)}
                >
                  {t.nodes[n.id].name}
                </button>
              ))}
            </div>
          </div>

          {/* the card over unseen copies of all of them, so the slot is always as tall as the tallest and the tour never moves the page */}
          <div className="cs-nm-slot">
            {NODES.map(({ id }) => (
              <div key={id} className="cs-nm-card cs-nm-sz" aria-hidden="true">
                <div className="cs-nm-card-top">
                  <span className="cs-nm-card-icon" />
                  <div>
                    <h4 data-t={fill(t.cardTitle, { name: t.nodes[id].name })} />
                    <span className="cs-nm-card-kicker" data-t={t.nodes[id].short} />
                  </div>
                </div>
                <dl className="cs-nm-deflist">
                  <div><dt data-t={t.terms.does} /><dd data-t={t.nodes[id].does} /></div>
                  <div><dt data-t={t.terms.hardware} /><dd data-t={t.nodes[id].hardware} /></div>
                  <div><dt data-t={t.terms.buzzer} /><dd data-t={t.nodes[id].alarm} /></div>
                </dl>
                <div className="cs-nm-status"><span className="cs-nm-status-dot" /><span data-t={id === FIRE ? longest(Object.values(t.status)) : t.status.idle} /></div>
              </div>
            ))}
            <Swap id={node.id + (nodeAlarm(node.id) ? '-alarm' : '')} ms={320}>
              <div className="cs-nm-card">
                <div className="cs-nm-card-top">
                  <span className="cs-nm-card-icon"><NodeGlyph kind={node.icon} /></span>
                  <div>
                    <h4>{fill(t.cardTitle, { name: t.nodes[node.id].name })}</h4>
                    <span className="cs-nm-card-kicker">{t.nodes[node.id].short}</span>
                  </div>
                </div>

                <dl className="cs-nm-deflist">
                  <div>
                    <dt>{t.terms.does}</dt>
                    <dd>{t.nodes[node.id].does}</dd>
                  </div>
                  <div>
                    <dt>{t.terms.hardware}</dt>
                    <dd>{t.nodes[node.id].hardware}</dd>
                  </div>
                  <div>
                    <dt>{t.terms.buzzer}</dt>
                    <dd>{t.nodes[node.id].alarm}</dd>
                  </div>
                </dl>

                <div className={`cs-nm-status${alert !== 'idle' && node.id === FIRE ? ' is-alarm' : ''}`}>
                  <span className="cs-nm-status-dot" />
                  {alert !== 'idle' && node.id === FIRE
                    ? t.status[alert]
                    : t.status.idle}
                </div>
              </div>
            </Swap>
          </div>

          <div className="cs-nm-actions">
            <button
              type="button"
              className={`cs-nm-sim${isAlerting ? ' is-busy' : ''}`}
              onClick={simulateAlert}
              disabled={isAlerting}
            >
              <span className="cs-nm-sim-dot" aria-hidden="true" />
              {isAlerting ? t.sim.busy : t.sim.run}
            </button>
            <p className="cs-nm-hint">{t.hint}</p>
          </div>
        </div>
      </div>

      <style>{`
        .cs-nm {
          --line: rgba(255,255,255,0.10);
          --glow: color-mix(in srgb, var(--hp-sky) 60%, transparent);
          --alarm: #ff5a4d;
          margin: 1.5rem 0 0.4rem;
          padding: clamp(20px, 3vw, 30px);
          border-radius: 22px;
          background: linear-gradient(160deg, rgba(22,18,26,0.86), rgba(13,11,16,0.94));
          border: 1px solid var(--hp-line);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
          position: relative;
          overflow: hidden;
        }
        .cs-nm-inner {
          display: grid; grid-template-columns: 1.18fr 0.96fr;
          gap: clamp(20px, 3vw, 38px); align-items: stretch;
          position: relative; z-index: 1;
        }

        /* ── Diagram stage ── */
        .cs-nm-stage { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; min-width: 0; }
        .cs-nm-ring {
          position: absolute; inset: clamp(14px, 3vw, 26px) auto auto clamp(14px, 3vw, 26px);
          width: min(440px, 92%); aspect-ratio: 1; border-radius: 50%;
          background: radial-gradient(circle, color-mix(in srgb, var(--hp-blue) 18%, transparent), transparent 70%);
          filter: blur(40px); opacity: 0.6; pointer-events: none;
        }
        .cs-nm-grid {
          position: relative; width: min(420px, 100%); aspect-ratio: 1;
          display: grid; place-items: center;
        }

        /* Each line starts at the hub centre and extends outward, rotated to
           point at its node (angle supplied per-element via --cs-rot). The
           grid is a perfect square, so a percentage width reaches exactly
           RADIUS_PCT of the side regardless of viewport size. */
        .cs-nm-line {
          position: absolute; left: 50%; top: 50%; height: 1.5px; width: 40%;
          transform-origin: 0 50%;
          transform: rotate(var(--cs-rot, 0deg));
          background: linear-gradient(90deg, color-mix(in srgb, var(--hp-sky) 38%, transparent), var(--line) 78%);
          transition: background 0.4s ease, box-shadow 0.4s ease, height 0.3s ease;
          pointer-events: none;
        }
        .cs-nm-line.is-hot {
          height: 2px;
          background: linear-gradient(90deg, color-mix(in srgb, var(--hp-sky) 85%, white 6%), color-mix(in srgb, var(--hp-blue) 50%, transparent) 85%);
          box-shadow: 0 0 14px -2px var(--glow);
        }
        .cs-nm-line.is-alarm {
          height: 2.5px;
          background: linear-gradient(90deg, color-mix(in srgb, var(--alarm) 92%, white 6%), color-mix(in srgb, var(--alarm) 55%, transparent) 85%);
          box-shadow: 0 0 16px -1px rgba(255,90,77,0.55);
          animation: csNmAlarmLine 0.7s ease-in-out infinite;
        }
        @keyframes csNmAlarmLine { 0%, 100% { opacity: 0.75; } 50% { opacity: 1; } }

        /* A pulse is a layer the size of the square with a dot in its middle: --from
           puts the dot on its node, and it travels to the hub at the centre. */
        .cs-nm-pulse {
          position: absolute; inset: 0; pointer-events: none;
          animation: csNmTravel 1.9s cubic-bezier(0.16, 1, 0.3, 1) both, csNmBlink 1.9s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes csNmTravel { from { transform: var(--from); } to { transform: none; } }
        @keyframes csNmBlink { 0%, 100% { opacity: 0; } 12%, 80% { opacity: 1; } }
        .cs-nm-pulse::before {
          content: ''; position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; border-radius: 50%;
          transform: translate(-50%, -50%);
          background: var(--hp-sky);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--hp-sky) 22%, transparent), 0 0 12px 1px var(--glow);
        }
        .cs-nm-pulse.is-hot::before { background: #fff; box-shadow: 0 0 0 4px color-mix(in srgb, var(--hp-sky) 32%, transparent), 0 0 16px 2px var(--glow); }
        .cs-nm-pulse.is-alarm { animation: none; transform: var(--to); transition: transform 1.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.35s cubic-bezier(0.16, 1, 0.3, 1); }
        @starting-style { .cs-nm-pulse.is-alarm { transform: var(--from); opacity: 0; } }
        .cs-nm-pulse.is-alarm::before {
          width: 9px; height: 9px;
          background: var(--alarm);
          box-shadow: 0 0 0 4px rgba(255,90,77,0.28), 0 0 18px 3px rgba(255,90,77,0.6);
        }

        /* Controller hub */
        .cs-nm-hub {
          position: relative; z-index: 2;
          width: clamp(118px, 28%, 142px); aspect-ratio: 1; border-radius: 50%;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
          text-align: center; padding: 10px;
          background: radial-gradient(120% 120% at 50% 18%, rgba(255,255,255,0.07), transparent 60%), linear-gradient(165deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015)), #17141b;
          border: 1px solid color-mix(in srgb, var(--hp-sky) 32%, var(--hp-line));
          box-shadow: 0 18px 50px -22px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.07);
          color: var(--hp-ink, #ececec);
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .cs-nm-hub-ping {
          position: absolute; inset: -1px; border-radius: 50%; pointer-events: none;
          border: 1px solid color-mix(in srgb, var(--hp-sky) 45%, transparent);
          opacity: 0; transform: scale(1);
        }
        .cs-nm-hub-icon { color: var(--hp-sky); margin-bottom: 1px; }
        .cs-nm-hub-label { font-family: 'oswaldbold'; font-size: 0.92rem; letter-spacing: -0.01em; color: #f3f3f3; line-height: 1.1; }
        /* Fixed-height slot keeps the hub from resizing as its subtitle
           crossfades between the idle caption and the surfaced-alert line. */
        .cs-nm-hub-sub-slot { position: relative; display: block; width: 100%; height: 2.6em; margin-top: 1px; }
        .cs-nm-hub-sub {
          position: absolute; inset: 0; display: block;
          font-family: 'inter'; font-size: 0.56rem; letter-spacing: 0.05em; line-height: 1.3;
          color: var(--hp-ink-dim, rgba(232,232,232,0.56));
          max-width: 13ch; margin: 0 auto;
        }
        .cs-nm-hub-sub[data-swap] { transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.28s cubic-bezier(0.16, 1, 0.3, 1); }
        @starting-style { .cs-nm-hub-sub[data-swap] { opacity: 0; transform: translateY(5px); } }
        .cs-nm-hub-sub[data-swap="out"] { opacity: 0; transform: translateY(-4px); }
        .cs-nm-hub-sub.is-alarm { color: #ffb4ac; font-weight: 600; letter-spacing: 0.04em; max-width: 12ch; }
        .cs-nm-hub.is-alert { border-color: rgba(255,90,77,0.5); box-shadow: 0 18px 50px -20px rgba(255,90,77,0.35), inset 0 1px 0 rgba(255,255,255,0.07); }
        .cs-nm-hub.is-hit .cs-nm-hub-ping { animation: csNmHubPing 0.85s cubic-bezier(0.16,1,0.3,1) 1; border-color: rgba(255,90,77,0.65); }
        @keyframes csNmHubPing { 0% { opacity: 0.9; transform: scale(1); } 100% { opacity: 0; transform: scale(1.55); } }

        /* Sensor nodes: left/top set inline as plain percentages (nodeCentre),
           recentred on that point so the spoke lines meet their middles. */
        .cs-nm-node {
          position: absolute; transform: translate(-50%, -50%);
          z-index: 3; cursor: pointer; appearance: none;
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          width: clamp(82px, 21%, 100px); padding: 11px 8px 10px;
          border-radius: 16px; text-align: center;
          /* Opaque base so the spokes never run through the label */
          background: linear-gradient(rgba(255,255,255,0.035), rgba(255,255,255,0.035)), #17141b; border: 1px solid rgba(255,255,255,0.1);
          color: var(--hp-ink-dim, rgba(232,232,232,0.6));
          box-shadow: 0 10px 30px -18px rgba(0,0,0,0.7);
          transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.3s ease, background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
        }
        .cs-nm-node:hover { transform: translate(-50%, -50%) translateY(-3px); border-color: color-mix(in srgb, var(--hp-sky) 38%, rgba(255,255,255,0.12)); }
        .cs-nm-node:focus-visible { outline: 2px solid var(--hp-sky); outline-offset: 3px; }
        .cs-nm-node-icon { color: color-mix(in srgb, var(--hp-ink-dim, #bbb) 70%, transparent); transition: color 0.3s ease; }
        .cs-nm-node-name { font-family: 'dmsans'; font-weight: 700; font-size: 0.78rem; color: inherit; line-height: 1.2; }
        .cs-nm-node-tag { font-family: 'inter'; font-size: 0.56rem; letter-spacing: 0.09em; text-transform: uppercase; color: inherit; opacity: 0.62; }
        .cs-nm-node.is-active {
          transform: translate(-50%, -50%) translateY(-4px);
          background: linear-gradient(color-mix(in srgb, var(--hp-blue) 16%, rgba(255,255,255,0.04)), color-mix(in srgb, var(--hp-blue) 16%, rgba(255,255,255,0.04))), #17141b;
          border-color: color-mix(in srgb, var(--hp-sky) 55%, transparent);
          color: #f4f4f4;
          box-shadow: 0 16px 40px -18px rgba(0,0,0,0.8), 0 0 0 1px color-mix(in srgb, var(--hp-sky) 18%, transparent), 0 0 24px -6px var(--glow);
        }
        .cs-nm-node.is-active .cs-nm-node-icon { color: var(--hp-sky); }
        .cs-nm-node.is-alarm {
          background: linear-gradient(rgba(255,90,77,0.14), rgba(255,90,77,0.14)), #17141b; border-color: rgba(255,90,77,0.6); color: #ffe2df;
          box-shadow: 0 16px 40px -16px rgba(255,90,77,0.4), 0 0 0 1px rgba(255,90,77,0.25);
          animation: csNmNodeFlash 0.6s ease-in-out infinite;
        }
        .cs-nm-node.is-alarm .cs-nm-node-icon { color: var(--alarm); }
        @keyframes csNmNodeFlash { 0%, 100% { transform: translate(-50%, -50%) translateY(-4px) scale(1); } 50% { transform: translate(-50%, -50%) translateY(-4px) scale(1.045); } }
        .cs-nm-node-buzz {
          position: absolute; top: 7px; right: 7px; width: 7px; height: 7px; border-radius: 50%;
          background: var(--alarm); box-shadow: 0 0 0 0 rgba(255,90,77,0.6);
          animation: csNmBuzz 0.55s ease-out infinite;
        }
        @keyframes csNmBuzz { 0% { box-shadow: 0 0 0 0 rgba(255,90,77,0.55); } 100% { box-shadow: 0 0 0 7px rgba(255,90,77,0); } }

        .cs-nm-caption {
          font-family: 'dmsans'; font-size: 0.78rem; line-height: 1.6; text-align: center;
          color: var(--hp-ink-dim, rgba(232,232,232,0.5)); max-width: 38ch; margin: 0;
        }

        /* ── Detail panel ── */
        .cs-nm-panel { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
        .cs-nm-panel-head { display: flex; flex-direction: column; gap: 10px; }
        .cs-nm-eyebrow {
          font-family: 'inter'; font-size: 0.66rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--hp-sky); font-weight: 600;
        }
        .cs-nm-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
        .cs-nm-tab {
          font-family: 'dmsans'; font-size: 0.74rem; font-weight: 600; cursor: pointer;
          padding: 7px 12px; border-radius: 999px; color: var(--hp-ink-dim, rgba(232,232,232,0.6));
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09);
          transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease, transform 0.2s ease;
        }
        .cs-nm-tab:hover { transform: translateY(-1px); color: #eee; border-color: rgba(255,255,255,0.18); }
        .cs-nm-tab:focus-visible { outline: 2px solid var(--hp-sky); outline-offset: 2px; }
        .cs-nm-tab.is-active {
          color: #fff; background: color-mix(in srgb, var(--hp-blue) 22%, transparent);
          border-color: color-mix(in srgb, var(--hp-sky) 50%, transparent);
        }
        .cs-nm-tab.is-alarm { color: #ffd9d4; background: rgba(255,90,77,0.16); border-color: rgba(255,90,77,0.5); }

        .cs-nm-card {
          padding: 16px clamp(16px, 2.4vw, 22px); border-radius: 16px;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          display: flex; flex-direction: column; gap: 13px;
        }
        .cs-nm-card[data-swap] { transition: opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1), transform 0.32s cubic-bezier(0.16, 1, 0.3, 1); }
        @starting-style { .cs-nm-card[data-swap] { opacity: 0; transform: translateY(10px); } }
        .cs-nm-card[data-swap="out"] { opacity: 0; transform: translateY(-8px); }
        .cs-nm-slot { display: grid; align-items: start; }
        .cs-nm-slot > * { grid-area: 1 / 1; min-width: 0; }
        .cs-nm-sz { visibility: hidden; pointer-events: none; }
        .cs-nm-sz [data-t]::before { content: attr(data-t); }
        .cs-nm-card-top { display: flex; align-items: center; gap: 12px; }
        .cs-nm-card-icon {
          display: grid; place-items: center; width: 38px; height: 38px; border-radius: 11px; flex-shrink: 0;
          background: color-mix(in srgb, var(--hp-blue) 18%, transparent); color: var(--hp-sky);
          border: 1px solid color-mix(in srgb, var(--hp-sky) 28%, transparent);
        }
        .cs-nm-card h4 { font-family: 'oswaldbold'; font-size: 1.06rem; color: #f1f1f1; margin: 0; letter-spacing: -0.01em; line-height: 1.15; }
        .cs-nm-card-kicker { font-family: 'inter'; font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--hp-ink-dim, rgba(232,232,232,0.5)); }
        .cs-nm-deflist { display: flex; flex-direction: column; gap: 9px; margin: 0; }
        .cs-nm-deflist > div { display: grid; grid-template-columns: 84px 1fr; gap: 12px; align-items: baseline; }
        .cs-nm-deflist dt { font-family: 'inter'; font-weight: 700; font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--hp-sky); margin: 0; }
        .cs-nm-deflist dd { font-family: 'dmsans'; font-size: 0.86rem; line-height: 1.6; color: rgba(232,232,232,0.78); margin: 0; }

        .cs-nm-status {
          display: inline-flex; align-items: center; gap: 9px; align-self: flex-start;
          font-family: 'dmsans'; font-size: 0.78rem; color: rgba(232,232,232,0.6);
          padding: 7px 13px 7px 11px; border-radius: 999px;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
        }
        .cs-nm-status-dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; box-shadow: 0 0 0 3px rgba(52,211,153,0.18); flex-shrink: 0; }
        .cs-nm-status.is-alarm { color: #ffd9d4; background: rgba(255,90,77,0.1); border-color: rgba(255,90,77,0.35); }
        .cs-nm-status.is-alarm .cs-nm-status-dot { background: var(--alarm); box-shadow: 0 0 0 3px rgba(255,90,77,0.22); animation: csNmBuzz 0.55s ease-out infinite; }

        .cs-nm-actions { margin-top: auto; display: flex; flex-direction: column; gap: 9px; padding-top: 4px; }
        .cs-nm-sim {
          align-self: flex-start; display: inline-flex; align-items: center; gap: 9px; cursor: pointer;
          font-family: 'dmsans'; font-weight: 600; font-size: 0.88rem; color: #fff;
          padding: 11px 18px; border-radius: 999px;
          background: color-mix(in srgb, var(--alarm) 20%, transparent);
          border: 1px solid color-mix(in srgb, var(--alarm) 48%, transparent);
          transition: transform 0.2s ease, border-color 0.25s ease, background 0.25s ease, opacity 0.25s ease;
        }
        .cs-nm-sim:hover:not(:disabled) { transform: translateY(-1px); border-color: color-mix(in srgb, var(--alarm) 70%, transparent); }
        .cs-nm-sim:active:not(:disabled) { transform: translateY(0); }
        .cs-nm-sim:focus-visible { outline: 2px solid var(--alarm); outline-offset: 3px; }
        .cs-nm-sim:disabled { cursor: progress; opacity: 0.72; }
        .cs-nm-sim-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--alarm); box-shadow: 0 0 0 3px rgba(255,90,77,0.25); flex-shrink: 0; }
        .cs-nm-sim.is-busy .cs-nm-sim-dot { animation: csNmBuzz 0.55s ease-out infinite; }
        .cs-nm-hint { font-family: 'dmsans'; font-size: 0.76rem; line-height: 1.6; color: var(--hp-ink-dim, rgba(232,232,232,0.46)); max-width: 44ch; margin: 0; }

        @media (max-width: 880px) {
          .cs-nm-inner { grid-template-columns: 1fr; gap: 26px; }
          .cs-nm-stage { padding-top: 6px; }
        }
        @media (max-width: 480px) {
          .cs-nm-grid { width: min(312px, 100%); }
          .cs-nm-hub { width: clamp(96px, 30%, 116px); gap: 2px; }
          .cs-nm-hub-label { font-size: 0.8rem; }
          /* Hide the idle caption to save space, but keep the alert line:
             it is the one moment the controller's read-out matters most. */
          .cs-nm-hub-sub-slot { height: 2.3em; }
          .cs-nm-hub-sub:not(.is-alarm) { display: none; }
          .cs-nm-hub-sub.is-alarm { font-size: 0.5rem; max-width: 10ch; }
          .cs-nm-node { width: clamp(70px, 23%, 84px); padding: 9px 6px 8px; gap: 3px; }
          .cs-nm-node-name { font-size: 0.7rem; }
          .cs-nm-node-tag { font-size: 0.5rem; }
          .cs-nm-deflist > div { grid-template-columns: 1fr; gap: 3px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-nm-line.is-alarm,
          .cs-nm-node.is-alarm,
          .cs-nm-node-buzz,
          .cs-nm-status.is-alarm .cs-nm-status-dot,
          .cs-nm-sim.is-busy .cs-nm-sim-dot { animation: none; }
          .cs-nm-hub-ping { animation: none; opacity: 0; }
          .cs-nm-pulse.is-alarm { transition-duration: 0.05s; }
        }
      `}</style>
    </div>
  );
}
