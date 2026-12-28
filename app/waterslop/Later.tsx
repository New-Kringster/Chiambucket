'use client';
/*
  The article's later chapters, each with its code in a file of its own that is
  fetched as the reader comes within two screens of it. The server still renders
  them whole and in place, so their words and their height are in the page's HTML
  from the start: nothing moves when a chapter wakes up, and #links land where
  they should.

  How it works: on the server the chapter renders as usual. In the browser this
  component claims only the wrapper and leaves the HTML inside it alone (an empty
  dangerouslySetInnerHTML does that while hydrating). When the chapter is near, its
  code is fetched and takes over that HTML as a React root of its own, which is why
  the one context the chapters read, UiContext, is handed on. A page reached from
  another page of the site has no such HTML, so there the chapter loads straight
  away, over a box of its height.

  React.lazy with Suspense, or next/dynamic, would not do: React sends large
  Suspense parts at the end of the page, hidden, for a script to move into place,
  and next/dynamic adds a preload for every part to the HTML.
*/
import { lazy, memo, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties } from 'react';
import { hydrateRoot, type Root } from 'react-dom/client';
import { UiProvider, useUi } from './UiContext';
import { whenNear } from './near';

const NO_BOX: CSSProperties = { display: 'contents' };   // the wrapper takes no part in the layout
const KEEP = { __html: '' };
/* True only while React takes over HTML from the server. Looking for the chapter in the document would not do: on a
   change of language the old page, with the same ids, is still there while the new one renders. */
const never = () => () => {};
const useFromServer = () => useState(useSyncExternalStore(never, () => false, () => true))[0];

function later<P extends object>(load: () => Promise<{ default: ComponentType<P> }>, room: CSSProperties) {
  const Part = lazy(load);
  return memo(function Later(props: P) {
    const ui = useUi();
    const wrap = useRef<HTMLDivElement>(null);
    const html = useFromServer();
    useEffect(() => {
      const el = wrap.current, chapter = el?.firstElementChild;
      if (!html || !el || !chapter) return;
      let off = false, root: Root | undefined;
      whenNear(chapter, 2).then(() => (off ? null : load())).then((m) => {
        if (off || !m) return;
        root = hydrateRoot(el, <UiProvider ui={ui}><m.default {...props} /></UiProvider>);
      });
      // a root can't be taken down while the page around it is still rendering
      return () => { off = true; setTimeout(() => root?.unmount()); };
      // the chapter keeps the words it was rendered with: another language is another page
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    if (typeof document === 'undefined') return <div style={NO_BOX}><Part {...props} /></div>;
    if (html) return <div ref={wrap} style={NO_BOX} suppressHydrationWarning dangerouslySetInnerHTML={KEEP} />;
    return <div style={NO_BOX}><Suspense fallback={<div style={room} />}><Part {...props} /></Suspense></div>;
  });
}

const film: CSSProperties = { height: '100svh', marginTop: '-100svh' };
const tall: CSSProperties = { minHeight: '300svh' };

export const DrumNetStory = later(() => import('./DrumNetFilm'), film);
export const ConfigKingChapter = later(() => import('./ConfigKingStory'), { height: 'calc(11.2 * 100svh)' });
export const FirmwareChapter = later(() => import('./ReadCycle'), tall);
export const CameraChapter = later(() => import('./FocusLab'), tall);
