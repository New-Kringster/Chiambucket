'use client';
/*
  AutoplayNote: a small note at the bottom of the screen, shown once a video's
  play() has been refused because the browser won't start videos by
  themselves (lib/autoplay.ts). On iPhones and iPads it says where the setting
  is. Closing it hides it for the rest of the visit. Its words are in
  components/reels/<lang>.ts (autoplay).
*/
import { useEffect, useState } from 'react';
import { useAutoplayBlocked } from '@/lib/autoplay';
import { useLang } from '@/lib/useLang';
import { useReelCopy } from './ProjectReel';

const KEY = 'autoplay-note-closed';

export default function AutoplayNote() {
  const blocked = useAutoplayBlocked();
  const copy = useReelCopy(useLang());
  const [closed, setClosed] = useState(true);
  const [ios, setIos] = useState(false);
  useEffect(() => {
    try { setClosed(sessionStorage.getItem(KEY) === '1'); } catch { setClosed(false); }
    setIos(/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  }, []);
  if (!blocked || closed || !copy) return null;
  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode: closed for this page only */ }
  };
  return (
    <div className="ap-note" role="status">
      <svg className="ap-note-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M10 9.6v4.8l4-2.4z" />
      </svg>
      <p>{ios ? copy.autoplay.ios : copy.autoplay.other}</p>
      <button type="button" className="ap-note-x" onClick={close} aria-label={copy.autoplay.close}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>
      </button>
    </div>
  );
}
