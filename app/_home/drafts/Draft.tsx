'use client';

import { useState } from 'react';
import { homeSans, homeSerif } from '../../fonts';
import type { HomeCopy } from '../_copy';
import { useLang } from '@/lib/useLang';
import { localize } from '@/lib/i18n';
import { SHELL } from '@/lib/shell';
import { PROJECTS, type Project } from '../content';
import { words } from './words';
import { Ridge, Assembly, Tuner } from './Openings';
import { Arrow } from './Arrow';
import './drafts.css';

export type DraftQuery = { searchParams: Promise<{ draft?: string | string[] }> };
export type Mode = 'ridge' | 'assembly' | 'tuner';
function Selection({ c, mode }: { c: HomeCopy; mode: Mode }) {
  const lang = useLang();
  const [filter, setFilter] = useState<Project['type'] | 'all'>('all');
  const [hover, setHover] = useState<string>();
  const projects = PROJECTS.filter(p => filter === 'all' || p.type === filter);
  const current = projects.find(p => p.id === hover) || projects[0];
  return <section className="folio" id="projects">
    <div className="folio-heading">
      <h2>{c.gallery.title}</h2>
      <div role="group" aria-label={c.gallery.filters}>
        {(['all','personal','internship','school'] as const).map(f =>
          <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter}>{f === 'all' ? c.gallery.all : c.gallery.types[f]}</button>)}
      </div>
    </div>
    <div className="archive-body">
      {mode === 'assembly' && <aside><img key={current.id} src={current.img} alt="" /><p>{c.projects[current.id].blurb}</p></aside>}
      <div className="index-list">
        {projects.map(p => {
          const title = c.projects[p.id].title;
          const content = <><img loading="lazy" src={p.img} alt="" /><span>{title}</span>
            <small>{p.url ? c.gallery.types[p.type] : c.gallery.soon}</small>{p.url && <Arrow angle={-45} />}</>;
          const activate = () => setHover(p.id);
          return p.url ? <a className="entry" onFocus={activate} onMouseEnter={activate} key={p.id} href={localize(p.url, lang)}>{content}</a>
            : <details key={p.id} onMouseEnter={activate} onFocus={activate}><summary className="entry">{content}</summary><p>{c.projects[p.id].blurb}</p></details>;
        })}
      </div>
    </div>
  </section>;
}

export default function Draft({ mode, c }: { mode: Mode; c: HomeCopy }) {
  const lang = useLang(), t = SHELL[lang], labels = words(lang);
  const Opening = { ridge: Ridge, assembly: Assembly, tuner: Tuner }[mode];
  return <main className={`draft ${mode} ${homeSans.variable} ${homeSerif.variable}`} id="start">
    <nav className="draft-nav">
      <a href="#start" aria-label={t.home}><img src="/images/logo.webp" alt="" /></a>
      <a href="#projects">{t.work}</a><a href={localize('/photography', lang)}>{t.photography}</a>
      <a href={localize('/homelab', lang)}>{t.homelab}</a><a href="#contact">{t.contact}<Arrow angle={45} /></a>
    </nav>
    <Opening c={c} t={t} labels={labels} lang={lang} />
    <Selection c={c} mode={mode} />
    <section className="bio">
      <div><h2>{c.hero.kicker}</h2><p>{c.hello.said}</p>
        <a href={localize('/homelab', lang)}>{c.lab.cta} <Arrow angle={-45} /></a></div>
      <a className="prints" href={localize('/photography', lang)}>
        {['13','03','04'].map(num => <img key={num} src={`/images/home/gal-${num}.webp`} alt="" loading="lazy" />)}
        <span>{c.photos.more} <Arrow angle={-45} /></span>
      </a>
    </section>
    <footer id="contact">
      <a href="mailto:braven@chiambucket.com">{c.contact.title} <Arrow angle={-45} /></a>
      <div><a href="mailto:braven@chiambucket.com">braven@chiambucket.com</a><a href={localize('/contact', lang)}>{c.contact.all}</a><a href={localize('/archive', lang)}>{c.hero.annivGo}</a></div>
      <div className="draft-switch">{(['ridge','assembly','tuner'] as const).map(m => <a href={'?draft=' + m} key={m} aria-current={mode === m ? 'page' : undefined}>{m}</a>)}</div>
    </footer>
  </main>;
}
