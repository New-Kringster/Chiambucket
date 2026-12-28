'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/* Reusable, accessible detail modal, portaled to <body> so nothing clips it.
   It opens and closes with CSS animations (homelab.css); while it closes it
   keeps showing the last item. */
export default function HlModal<T extends object>({ item, onClose, label, closeLabel, children }: {
  item: T | null;
  onClose: () => void;
  label: (item: T) => string;
  closeLabel: string;
  children: (item: T) => React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState<T | null>(item);
  if (item && item !== shown) setShown(item);

  useEffect(() => {
    if (item || !shown) return;
    const t = window.setTimeout(() => setShown(null), 250);
    return () => window.clearTimeout(t);
  }, [item, shown]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
    };
  }, [item, onClose]);

  if (!shown) return null;

  return createPortal(
    <div className={`hx-modal-scrim${item ? '' : ' is-leaving'}`} onClick={onClose}>
      <div className="hx-modal" role="dialog" aria-modal="true" aria-label={label(shown)} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="hx-modal-x" onClick={onClose} aria-label={closeLabel}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {children(shown)}
      </div>
    </div>,
    document.body,
  );
}
