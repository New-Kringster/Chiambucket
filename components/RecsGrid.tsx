'use client';
/* The grid of "More to explore": the first cards come from the server as `children`; the button fetches the rest,
   with their words in the page's language. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IcMore } from './Icons';
import { useNear } from '@/lib/useNear';
import type { Lang } from '@/lib/i18n';

const load = (lang: Lang) => Promise.all([import('./RecCards'), import(`./recs/${lang}`)]);

export default function RecsGrid({ exclude, lang, label, children }: { exclude: string; lang: Lang; label: string; children: ReactNode }) {
  const [rest, setRest] = useState<ReactNode>(null);
  const [ref, near] = useNear<HTMLDivElement>('100px 0px');
  const got = useRef<ReturnType<typeof load>>(undefined);
  const ready = () => (got.current ??= load(lang).catch((e) => { got.current = undefined; throw e; }));
  // the button is about to be seen: have the cards ready for it
  useEffect(() => { if (near) ready().catch(() => {}); }, [near]); // eslint-disable-line react-hooks/exhaustive-deps
  const more = () => ready().then(([{ default: RecCards }, { default: copy }]) => setRest(<RecCards rest exclude={exclude} lang={lang} copy={copy} />), () => {});
  return (
    <>
      <div className="hp-pf-grid">{children}{rest}</div>
      {!rest && (
        <div ref={ref} className="arec-more">
          <button className="hp-btn hp-btn-ghost" onClick={more}><IcMore /> {label}</button>
        </div>
      )}
    </>
  );
}
