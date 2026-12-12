# Chiambucket

Personal portfolio and website for Braven Chiam. Dark-themed ("Dark Sensory / Signal Archive": a static CSS background with a soft top light and faint perfboard dots, dark panels, a warm accent), deployed on Vercel. Projects are presented by the hardware, software and design work in each.

**Live site:** [chiambucket.com](https://chiambucket.com)

---

## Homepage previews on this branch

Open `/?draft=ridge`, `/?draft=assembly` or `/?draft=tuner` to compare three concepts with the original at `/`. The preview query makes homepage requests dynamic on this branch. The remaining site routes keep their existing rendering. Run `node --test scripts/check-home-drafts.cjs` with Playwright and Chromium installed. Use `BASE_URL` for a deployed preview.

## Stack

- **Next.js 15 (App Router) + React 19 + TypeScript** — `app/` directory, server components by default
- **framer-motion** — available for React animations (CSS handles most transitions)
- **GSAP ScrollTrigger** — the homepage scroll story (scroll-linked animations that ease toward native scrolling); **three.js** draws its 3D OCR Reader
- **Background** — one static CSS layer (`components/Backdrop.tsx`, styles at the end of `mainstyle.css`); no canvas or animation, so idle and scrolling pages do no background work
- **Vercel Analytics + Speed Insights** — loaded in `app/layout.tsx`
- **Lychee** — self-hosted photo galleries embedded via a remote script (loaded after paint, non-blocking)
- **No Tailwind, no CSS-in-JS** — one global stylesheet, `public/mainstyle.css`
- **Vercel** — static article pages and a dynamic homepage for these previews

## Running locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`. Use `npx tsc --noEmit` to type-check without disturbing a running dev server (don't run `next build` while `npm run dev` is live).

## Structure

| Path | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout — stylesheet links, loader, Nav/Footer, Analytics, sets per-page theme |
| `app/page.tsx` → `app/_home/HomeStory.tsx` | Homepage — a scroll story in chapters: opening, Hello, the OCR Reader in 3D, Project June and BeadReader as full-screen cards, the project gallery, On the bench, What I do, HomeLab in ASCII, Photos, Contact at dusk |
| `app/homelab/` | Interactive hardware tour, system map, example deployment and filterable services with public status checks |
| `app/<route>/page.tsx` | File-based routes (`/photography`, `/contact`, `/credits`, `/ai-use`, `/homelab`, article pages) |
| `app/[lang]/…` | The same pages in the other languages (`/ja`, `/ja/contact`, …) |
| `proxy.ts` | Sends a first visit to the visitor's language |
| `components/` | Shared `Nav`, `Footer`, `ClientEffects`, `SceneShell`/`SunlitScene` (the painted background), `ArticleRecommendations`, `ArticleScrollSpy` |
| `lib/theme.ts` | Per-page accent theme map (`data-theme` on `<html>`) |
| `public/mainstyle.css` | Single global stylesheet (~6300 lines) |
| `public/` | Images, fonts, downloads, `robots.txt` / `sitemap.xml` / `llms.txt` |
| `next.config.mjs` | Permanent redirects from the old `.html` URLs to clean routes |
| `vercel.json` | Security headers |

The [OCR Reader article](app/waterslop/Article.tsx) at `/waterslop` opens with an interactive meter capture. Its chapter menu links the 3D board, DrumNet film and simulator to the build notes, test results and report. Run `node --test scripts/check-ocr.cjs` with Playwright and Chromium against a running site (set `BASE_URL` to override localhost:3000).

Four project covers use the original photographs and app screens to link straight to the featured sections. Project June lets readers switch cameras within a recorded drive. BeadReader shows the app’s own screens and chapter permissions. Pantry and Scroll Ruler have hands-on simulators alongside the recorded demos. Run `node --test scripts/check-article-demos.cjs` against a running site with Playwright and Chromium to check all four articles.

Article pages: `/pantry`, `/scroll-ruler`, `/project-june`, `/lumen`, `/beadreader`, `/waterslop`, `/pip`, `/brolocator`, `/csdp`, `/pandus`, `/elecf`.

`/pip` is a scroll-driven product page for Pip, a desk pet on an M5Stack Tab5 run by the DeepSeek Harness: a three.js Tab5 hero (built on M5Stack's MIT-licensed Tab5 structure model), chapter openers per desktop colour, Pip's moods rendered by its firmware's own drawing code, and real screen recordings from the tablet and the browser Pip drives.

## Languages

Every page, the project articles included, is also in Simplified Chinese, Japanese, Dutch, German, Russian, French and Spanish, at `/zh`, `/ja`, `/nl`, `/de`, `/ru`, `/fr` and `/es` (for example `/ja/contact`, `/de/pip`). A first visit is sent to the browser's language (`proxy.ts`), and the globe at the right end of the nav switches language and remembers the choice. Each page's words live in a `_copy` file per language beside it (`lib/i18n.ts` has the helpers, `lib/shell.ts` the nav and footer words); see the Languages section of `CLAUDE.md` before changing copy. Every copy change ships in all languages: `npm run check:i18n` checks it, a pre-commit hook blocks English-only copy changes, and the build fails if a page or translation is missing.

## Theming

Each route maps to a named accent theme (`blue`, `violet`, `indigo`, `mauve`, `steel`) via `lib/theme.ts`, written to `<html data-theme="…">` and resolved by CSS-variable blocks in `mainstyle.css`. Hues are sampled from a saved navy → lavender → mauve → violet gradient so pages read distinctly while staying cohesive.

## Deployment

Static-friendly Next.js app on Vercel; `npm run build` must pass. Dev tooling (`serve.mjs`, `screenshot*.mjs`, `shot.mjs`, scratch files) is excluded from deploys via `.vercelignore`.
