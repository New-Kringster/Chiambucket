'use client';
import { useHomelabCopy } from './_copy/context';
import { Glyph } from './Constellation';
import Pic from './Pic';

/* the systems' small pictures, by the name each step is "at" */
const PIC: Record<string, string> = {
  'braven-agents': '/images/homelab/agents.webp',
  NewMain: '/images/homelab/newmain.webp',
  'Nginx Proxy Manager': '/images/npm-icon.webp',
  Cloudflare: '/images/cloudflare-icon.webp',
};

export default function Run() {
  const c = useHomelabCopy();
  return (
    <section className="hx-band" id="prompt" aria-labelledby="hx-run-title">
      <div className="hx-wrap hx-run-stage">
        <div className="hx-run-left">
          <h2 className="hx-h2" id="hx-run-title">{c.prompt.title}</h2>
          <p className="hx-run-lead">{c.prompt.lead}</p>
          <div className="hx-term">
            <span className="hx-term-label">{c.prompt.requestLabel}</span>
            <p className="hx-term-line"><span aria-hidden="true">› </span>{c.prompt.request}</p>
          </div>
        </div>
        <ol className="hx-path">
          {c.prompt.steps.map((s, i) => (
            <li key={i} className="hx-stop">
              <span className="hx-stop-dot" aria-hidden="true" />
              <span className="hx-stop-pic" aria-hidden="true">{PIC[s.at] ? <Pic src={PIC[s.at]} sizes="52px" /> : s.at === 'UniFi' && <Glyph id="unifi" />}</span>
              <span className="hx-stop-text">
                <b>{s.at}</b>
                <span>{s.t}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
