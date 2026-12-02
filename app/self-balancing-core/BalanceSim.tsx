'use client';
/*
  Try it: the firmware's controller (src/control.cpp in ReactionWheel) running
  on the rough body-and-wheel model from its tools/sim.py, at the same 500 Hz.

  The model: the body is an inverted pendulum on its corner (mgl, Ib), the
  wheel is the Roller's housing (Iw), the motor's torque is Kt times the
  current, and pushing the wheel further the way it spins fades to nothing at
  its ~600 rpm top speed on 5 V. On top of sim.py there is a little gyroscope
  noise and a slowly wandering push on the body, so the wheel has something to
  do while it stands. The constants are estimates, not measurements.

  The physics runs in a requestAnimationFrame loop that only runs while the
  widget is on screen. The body and the wheel move through refs every frame;
  the screen and the readouts re-render ten times a second, like the
  firmware's own screen.
*/
import { useCallback, useEffect, useRef, useState } from 'react';
import { Core } from '../pantry/Core';
import type { SelfBalancingCopy } from './_copy';

type T = SelfBalancingCopy['sim'];
type GainKey = 'kp' | 'kd' | 'ks' | 'trim';

const DEG = Math.PI / 180, RPM = 2 * Math.PI / 60;
const MGL = 0.10, IB = 4.5e-4, IW = 3.3e-5, KT = 0.048; // N·m, kg·m², kg·m², N·m/A (estimates, from sim.py)
const WMAX = 600, LIMIT = 600, DT = 0.002; // rpm, mA, s
const FALL = 25, REST = 45; // deg: lets go, then lies on its side
const SETPOINT_ERR = 0.6; // deg: the balance point starts this far off, for the trim to find
const PUSH = 70; // deg/s added by one push
const NOISE_GYRO = 2, NOISE_PUSH = 0.0005, NOISE_TAU = 0.4; // deg/s, N·m, s
const HISTORY = 800; // 8 s at 100 Hz, like the tuning page
/** the gains I ended on, the slider ranges and steps */
const MINE: Record<GainKey, number> = { kp: 200, kd: 15, ks: 0.6, trim: 1 };
const RANGE: Record<GainKey, [number, number, number]> = { kp: [0, 300, 5], kd: [0, 30, 0.5], ks: [0, 1.5, 0.05], trim: [0, 5, 0.1] };
const KEYS: GainKey[] = ['kp', 'kd', 'ks', 'trim'];

const clamp = (v: number, a: number) => Math.max(-a, Math.min(a, v));
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const fmt = (v: number, d = 1) => { const a = Math.abs(v).toFixed(d); return (Number(a) === 0 ? '' : v > 0 ? '+' : '−') + a; };

type Sim = { th: number; thd: number; w: number; spin: number; off: number; dist: number; i: number; fallen: boolean; n: number };
const fresh = (): Sim => ({ th: (Math.random() - 0.5) * 1.2 * DEG, thd: 0, w: 0, spin: 0, off: 0, dist: 0, i: 0, fallen: false, n: 0 });

/** one 2 ms step of the firmware's loop and the model */
function step(s: Sim, g: Record<GainKey, number>, wrongSign: boolean) {
  const rpm = s.w / RPM;
  let i: number;
  if (!s.fallen) {
    const err = s.th / DEG - (SETPOINT_ERR + s.off);
    const rate = s.thd / DEG + gauss() * NOISE_GYRO;
    i = clamp(g.kp * err + g.kd * rate + (wrongSign ? -g.ks : g.ks) * rpm, LIMIT);
    if (i * rpm > 0) i *= Math.max(0, 1 - Math.abs(rpm) / WMAX); // no push left near top speed
    s.off = clamp(s.off - g.trim * (rpm / 1000) * DT, 10);
    s.dist += (-s.dist / NOISE_TAU) * DT + NOISE_PUSH * Math.sqrt((2 * DT) / NOISE_TAU) * gauss();
  } else {
    i = clamp(-0.3 * rpm, 150); // FALLEN: the firmware brakes the wheel
    s.dist = 0;
  }
  const tau = KT * i * 1e-3;
  const resting = s.fallen && Math.abs(s.th) >= REST * DEG;
  const thdd = resting ? 0 : (MGL * Math.sin(s.th) - tau + s.dist) / IB;
  s.thd += thdd * DT; s.th += s.thd * DT;
  s.w += (tau / IW - thdd) * DT;
  s.spin += s.w * DT;
  s.i = i;
  if (!s.fallen && Math.abs(s.th) > FALL * DEG) s.fallen = true;
  if (s.fallen && Math.abs(s.th) >= REST * DEG) { s.th = Math.sign(s.th) * REST * DEG; s.thd = 0; }
}

type View = { tilt: number; rpm: number; ma: number; fallen: boolean };

export default function BalanceSim({ t }: { t: T }) {
  const root = useRef<HTMLDivElement>(null);
  const arm = useRef<HTMLDivElement>(null);
  const wheel = useRef<HTMLSpanElement>(null);
  const graph = useRef<HTMLCanvasElement>(null);
  const sim = useRef<Sim>(fresh());
  const hist = useRef({ tilt: new Float32Array(HISTORY), rpm: new Float32Array(HISTORY), at: 0 });
  const [gains, setGains] = useState(MINE);
  const [wrongSign, setWrongSign] = useState(false);
  const live = useRef({ gains, wrongSign });
  live.current = { gains, wrongSign };
  const [view, setView] = useState<View>({ tilt: 0, rpm: 0, ma: 0, fallen: false });
  const [touched, setTouched] = useState(false);

  const push = useCallback((dir: -1 | 1) => {
    setTouched(true);
    const s = sim.current;
    if (!s.fallen) s.thd += dir * PUSH * DEG;
  }, []);
  const reset = useCallback(() => {
    const s = sim.current;
    Object.assign(s, fresh(), { spin: s.spin });
  }, []);

  /* the loop: physics at 500 Hz, drawing at the display's rate, only while on screen */
  useEffect(() => {
    const el = root.current, cv = graph.current;
    if (!el || !cv) return;
    let raf = 0, last = 0, acc = 0, lastView = 0, onScreen = false;
    const css = getComputedStyle(el);
    const accent = (css.getPropertyValue('--sa-accent').trim() || '240,180,90');
    const draw = () => {
      const ctx = cv.getContext('2d'); if (!ctx) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const h = hist.current, half = H / 2, pad = 8;
      const lane = (top: number, scale: number, data: Float32Array, color: string, marks: number[]) => {
        const mid = top + half / 2, amp = half / 2 - pad;
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(0, mid + 0.5); ctx.lineTo(W, mid + 0.5); ctx.stroke();
        for (const m of marks) {
          ctx.strokeStyle = 'rgba(255,106,61,0.55)'; ctx.setLineDash([4, 4]);
          for (const sgn of [-1, 1]) { const y = mid - sgn * (m / scale) * amp; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
          ctx.setLineDash([]);
        }
        ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let k = 0; k < HISTORY; k++) {
          const v = data[(h.at + k) % HISTORY]!;
          const x = (k / (HISTORY - 1)) * W, y = mid - Math.max(-1, Math.min(1, v / scale)) * amp;
          if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      };
      lane(0, 10, h.tilt, `rgb(${accent})`, []);
      lane(half, 800, h.rpm, '#30d158', [WMAX]);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now; acc += dt;
      const s = sim.current, { gains: g, wrongSign: ws } = live.current;
      while (acc >= DT) {
        step(s, g, ws); acc -= DT;
        if (++s.n % 5 === 0) { const h = hist.current; h.tilt[h.at] = s.fallen ? clamp(s.th / DEG, 10) : s.th / DEG - (SETPOINT_ERR + s.off); h.rpm[h.at] = s.w / RPM; h.at = (h.at + 1) % HISTORY; }
      }
      if (arm.current) arm.current.style.transform = `rotate(${(s.th / DEG).toFixed(2)}deg)`;
      if (wheel.current) wheel.current.style.transform = `rotate(${((s.spin / DEG) / 8) % 360}deg)`; // an eighth of the real speed, so the eye can follow it
      draw();
      if (now - lastView > 100) {
        lastView = now;
        setView({ tilt: s.fallen ? s.th / DEG : s.th / DEG - (SETPOINT_ERR + s.off), rpm: s.w / RPM, ma: s.i, fallen: s.fallen });
      }
    };
    const io = new IntersectionObserver(([e]) => {
      const vis = !!e?.isIntersecting;
      if (vis && !onScreen) { last = 0; raf = requestAnimationFrame(frame); }
      if (!vis && onScreen) cancelAnimationFrame(raf);
      onScreen = vis;
    }, { rootMargin: '80px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const onStage = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    push(e.clientX < r.left + r.width / 2 ? -1 : 1);
  };
  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); push(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); push(1); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reset(); }
  };
  const changed = KEYS.some((k) => gains[k] !== MINE[k]) || wrongSign;
  const nearTop = Math.abs(view.rpm) > WMAX * 0.85;

  return (
    <div className={`sbx${view.fallen ? ' is-fallen' : ''}`} ref={root} data-no-zoom>
      <div className="sbx-stage" role="button" tabIndex={0} aria-label={t.stage} onPointerDown={onStage} onKeyDown={onKey}>
        <div className="sbx-floor" aria-hidden="true" />
        <div className="sbx-arm" ref={arm} aria-hidden="true">
          <div className="sbx-body">
            <span className="sbx-roller"><span className="sbx-roller-rim" ref={wheel} /></span>
            <Core className="sbx-core">
              <div className="sbx-screen">
                <span className={`sbx-pill${view.fallen ? ' is-fallen' : ''}`}>{view.fallen ? t.state.fallen : t.state.balancing}</span>
                <span className="sbx-big">{fmt(view.tilt)}</span>
                <span className="sbx-small">{t.tiltUnit}</span>
                <span className="sbx-line">{t.wheel} {Math.round(view.rpm)} rpm</span>
                <span className="sbx-bar"><i style={{ transform: `translateX(${clamp(view.rpm / 1000, 1) * 50}%)` }} /></span>
              </div>
            </Core>
          </div>
        </div>
        {!touched && <p className="sbx-hint" aria-hidden="true">{t.hint}</p>}
      </div>

      <div className="sbx-panel">
        <dl className="sbx-read">
          <div><dt>{t.readouts.tilt}</dt><dd>{fmt(view.tilt)}°</dd></div>
          <div className={nearTop ? 'is-hot' : undefined}><dt>{t.readouts.rpm}</dt><dd>{fmt(view.rpm, 0)} <small>rpm</small></dd></div>
          <div><dt>{t.readouts.current}</dt><dd>{fmt(view.ma, 0)} <small>mA</small></dd></div>
        </dl>
        <div className="sbx-acts">
          <button type="button" onClick={() => push(-1)} disabled={view.fallen}>{t.pushLeft}</button>
          <button type="button" onClick={() => push(1)} disabled={view.fallen}>{t.pushRight}</button>
          <button type="button" className={`sbx-reset${view.fallen ? ' is-due' : ''}`} onClick={reset}>{t.reset}</button>
        </div>
        <div className="sbx-gains">
          {KEYS.map((k) => {
            const [min, max, stp] = RANGE[k];
            const [label, help] = t.gains[k];
            return (
              <label key={k} className="sbx-gain">
                <span className="sbx-gain-head"><b>{label}</b><output>{gains[k].toFixed(stp < 0.1 ? 2 : stp < 1 ? 1 : 0)}</output></span>
                <input type="range" min={min} max={max} step={stp} value={gains[k]}
                  onChange={(e) => setGains((g) => ({ ...g, [k]: Number(e.target.value) }))} />
                <span className="sbx-help">{help}</span>
              </label>
            );
          })}
          <label className="sbx-sign">
            <input type="checkbox" checked={wrongSign} onChange={(e) => setWrongSign(e.target.checked)} />
            <span>{t.sign}</span>
          </label>
          <button type="button" className="sbx-mine" disabled={!changed} onClick={() => { setGains(MINE); setWrongSign(false); }}>{t.defaults}</button>
        </div>
      </div>

      <figure className="sbx-graph">
        <div className="sbx-graph-labels" aria-hidden="true">
          <span>{t.graphTilt}</span>
          <span>{t.graphWheel} <em>{t.ceiling}</em></span>
        </div>
        <canvas ref={graph} role="img" aria-label={t.graph} />
      </figure>
    </div>
  );
}

