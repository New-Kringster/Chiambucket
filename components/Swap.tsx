'use client';
/*
  What the article widgets need from an animation library, done with CSS.

  <Swap id ms> shows one element. When `id` changes, the old one plays its way
  out for `ms`, then the new one comes in. The element carries data-swap="in" or
  "out"; the widget's own CSS says how it moves:

    .x[data-swap] { transition: opacity 0.3s, transform 0.3s; }
    @starting-style { .x[data-swap] { opacity: 0; transform: translateY(6px); } }
    .x[data-swap="out"] { opacity: 0; transform: translateY(-6px); }
*/
import { cloneElement, useEffect, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';

const REDUCE = '(prefers-reduced-motion: reduce)';
const onReduceChange = (cb: () => void) => {
  const q = window.matchMedia(REDUCE);
  q.addEventListener('change', cb);
  return () => q.removeEventListener('change', cb);
};
/** false on the server and while hydrating, so the markup matches */
export const useReducedMotion = () => useSyncExternalStore(onReduceChange, () => window.matchMedia(REDUCE).matches, () => false);

export default function Swap({ id, ms, children }: { id: string; ms: number; children: ReactElement<{ 'data-swap'?: 'in' | 'out' }> }) {
  const [shown, setShown] = useState(id);
  const latest = useRef(id);
  latest.current = id;
  if (!ms && shown !== id) setShown(id);
  const leaving = ms > 0 && shown !== id;
  const last = useRef(children); // what is on screen, kept as it was while it leaves
  if (!leaving) last.current = children;
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setShown(latest.current), ms);
    return () => clearTimeout(t);
  }, [leaving, ms]);
  return cloneElement(last.current, { key: leaving ? shown : id, 'data-swap': leaving ? 'out' : 'in' });
}

/** 'in' while `show`, then 'out' for `ms` more so it can fade, then null: not there. */
export function usePresence(show: boolean, ms: number): 'in' | 'out' | null {
  const [held, setHeld] = useState(show);
  useEffect(() => {
    if (show) { setHeld(true); return; }
    const t = setTimeout(() => setHeld(false), ms);
    return () => clearTimeout(t);
  }, [show, ms]);
  return show ? 'in' : held ? 'out' : null;
}

/** Loops `frames` on the element while `on`, then eases it back to rest from wherever it was. */
export function useLoop<E extends HTMLElement>(on: boolean, frames: Record<string, string>[], ms: number, restMs: number, easing = 'linear') {
  const ref = useRef<E>(null);
  const spec = useRef(frames);
  useEffect(() => {
    const el = ref.current;
    if (!on || !el?.animate) return;
    const loop = el.animate(spec.current.map((f) => ({ ...f, easing })), { duration: ms, iterations: Infinity });
    return () => {
      const now = getComputedStyle(el);
      const from = Object.fromEntries(Object.keys(spec.current[0]).map((k) => [k, now.getPropertyValue(k)]));
      loop.cancel();
      if (restMs) el.animate([{ ...from, offset: 0 }], { duration: restMs, easing: 'ease' });
    };
  }, [on, ms, restMs, easing]);
  return ref;
}
