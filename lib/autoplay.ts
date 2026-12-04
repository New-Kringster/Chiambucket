/*
  Whether this browser refuses to start videos by themselves. iPhones do when
  Auto-Play Video Previews is off (Settings > Accessibility > Motion) or Low
  Power Mode is on: every play() not started by a tap fails with
  NotAllowedError. Code that autoplays reports its refusals here, then shows
  still pictures and stops retrying, and the homepage shows a short note.
*/
import { useSyncExternalStore } from 'react';

let blocked = false;
const subs = new Set<() => void>();

/** Pass a play() rejection here; only NotAllowedError counts. */
export function noteRefused(e: unknown) {
  if (blocked || (e as Error | null)?.name !== 'NotAllowedError') return;
  blocked = true;
  subs.forEach((f) => f());
}

export const autoplayBlocked = () => blocked;

export function onAutoplayBlocked(f: () => void) {
  subs.add(f);
  return () => { subs.delete(f); };
}

export function useAutoplayBlocked() {
  return useSyncExternalStore(onAutoplayBlocked, autoplayBlocked, () => false);
}
