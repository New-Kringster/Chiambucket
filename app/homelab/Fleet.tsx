'use client';
import { MACHINES, type MachineId } from './data';
import { useHomelabCopy } from './_copy/context';
import { localize } from '@/lib/i18n';
import { useLang } from '@/lib/useLang';
import { fill } from '@/lib/fill';
import Pic from './Pic';

function PlannedOutline() {
  return (
    <svg className="hx-outline" viewBox="0 0 240 110" aria-hidden="true">
      <path d="M20 40 L120 12 L220 40 L220 70 L120 98 L20 70 Z M20 40 L120 68 L220 40 M120 68 L120 98" />
      <path d="M36 56 L104 75 M36 63 L104 82" />
    </svg>
  );
}

type Props = {
  selected: MachineId | null;
  onSelect: (id: MachineId | null) => void;
};

export default function Fleet({ selected, onSelect }: Props) {
  const lang = useLang();
  const { machines: c } = useHomelabCopy();
  const machine = MACHINES.find(m => m.id === selected);
  const info = machine && c.items[machine.id];

  return (
    <section className="hx-band hx-fleet" id="machines" aria-labelledby="hx-fleet-title">
      <div className="hx-wrap">
        <h2 className="hx-h2" id="hx-fleet-title">{c.title}</h2>
        <div className="hx-options" role="group" aria-label={c.title}>
          <button type="button" aria-pressed={!selected} onClick={() => onSelect(null)}>{c.tag}</button>
          {MACHINES.map(m => (
            <button key={m.id} type="button" aria-pressed={m.id === selected} onClick={() => onSelect(m.id)}>
              {c.items[m.id].name}
            </button>
          ))}
        </div>
        <div className="hx-machine" aria-live="polite">
          {machine && info ? (
            <>
              <div className="hx-product" key={machine.id}>
                {machine.photo ? <Pic src={machine.photo} sizes="(max-width: 820px) 50vw, 45vw" alt={fill(c.photoAlt, { name: info.name })} /> : <PlannedOutline />}
              </div>
              <div>
                <span className="hx-tag">{machine.planned ? c.planned : info.role}</span>
                <h3>{info.name}</h3>
                <p>{info.blurb}</p>
                {machine.id === 'blade' && (
                  <a className="hx-drum" href={localize('/waterslop#drumnet', lang)}>{c.drum} <span aria-hidden="true">→</span></a>
                )}
                <dl>
                  {info.specs.map(sp => <div key={sp.k}><dt>{sp.k}</dt><dd>{sp.v}</dd></div>)}
                </dl>
              </div>
            </>
          ) : (
            <>
              <div className="hx-product"><Pic className="hx-rack" src="/images/hl-rack-real.jpg" sizes="(max-width: 820px) 92px, 223px" alt={c.rack.alt} /></div>
              <div>
                <h3>{c.tag}</h3>
                <p>{c.rack.caption} {c.lead}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
