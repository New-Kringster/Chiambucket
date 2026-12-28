import type { ReactNode } from 'react';
import { homeSans, homeSerif } from '../app/fonts';
import { localize, type Lang } from '../lib/i18n';
import { pic } from '../lib/pic';
import AiMark from './AiMark';
import ArticleLinks, { type ArtLink } from './ArticleLinks';
import './project-cover.css';

type Cover = {
  project: 'june' | 'beadreader' | 'pantry' | 'ruler';
  lang: Lang;
  hero: { back: string; title: ReactNode; lead: string; tag: string; builtWith: string; meta?: string };
  jump: { href: string; label: string };
  links: ArtLink[];
  visual: ReactNode;
  children: ReactNode;
};

export default function ProjectCover({ project, lang, hero, jump, links, visual, children }: Cover) {
  return (
    <header className={`project-cover pc-${project} ${homeSans.variable} ${homeSerif.variable}`}>
      <div className="pc-inner hp-section">
        <div className="pc-top">
          <a href={localize('/#projects', lang)}><span aria-hidden="true">←</span> {hero.back}</a>
          <span>
            {(project === 'pantry' || project === 'ruler') && <i className="hp-m5" aria-hidden="true" />}
            {hero.tag}
          </span>
        </div>
        <div className="pc-visual">{visual}</div>
        <div className="pc-copy">
          <h1>{hero.title}</h1>
          <p>{hero.lead}</p>
          <div className="pc-actions">
            <a className="pc-jump" href={jump.href}>{jump.label}<span aria-hidden="true">↓</span></a>
            <ArticleLinks links={links} linkClassName="pc-resource" />
          </div>
        </div>
        <div className="pc-credits">
          <div className="pc-tools"><span>{hero.builtWith}</span><div className="icon-stack">{children}</div></div>
          {hero.meta && <span>{hero.meta}</span>}
          <AiMark project={`proj-${project}`} lang={lang} />
        </div>
      </div>
    </header>
  );
}

/** Points are relative to each transparent product photograph. */
export function HardwarePlate({ device, alt, parts }: {
  device: 'pantry' | 'scroll-ruler'; alt: string; parts: { b: string }[];
}) {
  const points = device === 'pantry'
    ? [[221, 167], [405, 350], [235, 418]]
    : [[230, 157], [335, 308], [320, 414]];
  return (
    <div className="pc-plate">
      <img {...pic(`/images/${device}/cover.webp`, '(max-width: 900px) 190px, 34vw')} alt={alt} fetchPriority="high" />
      <svg viewBox="0 0 560 540" aria-hidden="true">
        {points.map(([x, y], i) => {
          const end = [[138, 66], [462, 475], [150, 475]][i];
          return (
            <g key={i}>
              <path d={`M${x} ${y} L${end[0]} ${end[1]} H${i === 1 ? 545 : 15}`} fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="5" fill="currentColor" stroke="#101923" strokeWidth="2" />
            </g>
          );
        })}
      </svg>
      {parts.map(({ b }, i) => <span key={b} className={`pc-label pc-label-${i}`}>{b}</span>)}
    </div>
  );
}
