'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { themeForPath } from '../lib/theme';
import { isEmbed } from '../lib/embed';
import { splitLang } from '../lib/i18n';
import { whenIdle } from '../lib/idle';

/*
  SceneShell mounts the painted scene for the current route (mounted once in
  app/layout.tsx). Each route's theme picks its scene (lib/theme.ts).

  The page itself only carries the sky: CSS gradients (app/scenes.css), there
  from the first paint. The painting (SunlitScene.tsx: its code, its pictures
  and the work of drawing it) comes once the page has settled and fades in
  over that sky. After the first page it is already here and starts at once.
*/
type Painted = typeof import('./SunlitScene');
let ready: Painted | null = null;

function Scene({ theme }: { theme: string }) {
  const [painted, setPainted] = useState<Painted | null>(ready);

  useEffect(() => {
    if (painted) return;
    let live = true;
    let timer = 0;
    const load = () => import('./SunlitScene').then(
      (m) => { ready = m; if (live) setPainted(m); },
      () => { if (live) timer = window.setTimeout(load, 5000); }, // a dropped connection: try again
    );
    const cancel = whenIdle(load);
    return () => { live = false; cancel(); window.clearTimeout(timer); };
  }, [painted]);

  return (
    <>
      <div className="sl-scene" aria-hidden="true">
        <div className="sl-sky" />
        <div className="sl-wash" />
        {painted && <painted.SceneLayers theme={theme} />}
        <div className="sl-sun-bloom" />
      </div>
      {painted && <painted.SceneField theme={theme} />}
    </>
  );
}

export default function SceneShell() {
  const pathname = usePathname();
  // The homepage draws its own chapters (app/_home/HomeStory.tsx), and the HomeLab
  // is told the same way on black (app/homelab), so neither has a scene.
  const { base } = splitLang(pathname);
  if (base === '/' || base === '/homelab' || isEmbed(pathname)) return null;
  return <Scene key={pathname} theme={themeForPath(base)} />;
}
