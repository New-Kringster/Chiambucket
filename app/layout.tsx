import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ClientEffects from '../components/ClientEffects';
import PageTransition from '../components/PageTransition';
import ArticleLightbox from '../components/ArticleLightbox';
import SceneShell from '../components/SceneShell';
import GlassDefs from '../components/GlassDefs';
import { THEME_MAP, DEFAULT_THEME, NIGHT_THEMES } from '../lib/theme';
import { HTML_LANG } from '../lib/i18n';
import './sunlit.css';
import './scenes.css';
import './i18n.css';

/* viewport-fit=cover lets every page draw under the phone's status bar and Safari's toolbars, so they
   show the page through them instead of a solid band; fixed edges add the safe-area insets. */
export const viewport: Viewport = {
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.chiambucket.com'),
  authors: [{ name: 'Braven Chiam' }],
  icons: { icon: '/images/icon.png' },
  openGraph: {
    siteName: 'Chiambucket',
    type: 'website',
    images: [{ url: '/images/logo.png' }],
  },
  twitter: { card: 'summary_large_image' },
};

/* In production mainstyle.css is served minified under a name that changes with its content, so phones
   keep it for good, and its @font-face rules go in the page; scripts/main-css.mjs writes both before the
   build and next.config.mjs passes them on. */
const MAIN_CSS = process.env.MAIN_CSS || '/mainstyle.css';
const FONT_FACES = process.env.FONT_FACES;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Set the page's theme (and .is-day / .is-night) before paint to avoid a colour flash; and let a
            picture whose small AVIF copy fails to load fall back to its original (lib/pic.ts) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var m=${JSON.stringify(THEME_MAP)};var p=location.pathname;var d=document.documentElement;var L=${JSON.stringify(HTML_LANG)};var s=p.split('/')[1];if(s&&s!=='en'&&L[s]){d.lang=L[s];p=p.slice(s.length+1)||'/';}if(p.length>1&&p.slice(-1)==='/')p=p.slice(0,-1);var t=m[p]||${JSON.stringify(DEFAULT_THEME)};d.setAttribute('data-theme',t);d.classList.add('sensory-active',${JSON.stringify(NIGHT_THEMES)}.indexOf(t)>=0?'is-night':'is-day');var u=navigator.userAgentData;if(u&&u.brands&&u.brands.some(function(b){return /Chrom/.test(b.brand)}))d.classList.add('lg-refract');addEventListener('error',function(e){var i=e.target;if(i&&i.tagName==='IMG'&&i.srcset){i.removeAttribute('srcset');i.removeAttribute('sizes')}},true);})();`,
          }}
        />
        {FONT_FACES && <style id="first-fonts" dangerouslySetInnerHTML={{ __html: FONT_FACES }} />}
        <link rel="stylesheet" href={MAIN_CSS} />
      </head>
      <body>
        <ClientEffects />
        <PageTransition />
        <ArticleLightbox />
        <SceneShell />
        <GlassDefs />
        <Nav />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
