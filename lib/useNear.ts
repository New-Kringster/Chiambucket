'use client';
import { useEffect, useRef, useState } from 'react';

/** True once the element is within `margin` of the screen, and from then on. For things that cost
    something to load: a widget's code, a clip, a page in a frame. */
export function useNear<E extends Element>(margin = '600px 0px') {
  const ref = useRef<E>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [near, margin]);
  return [ref, near] as const;
}
