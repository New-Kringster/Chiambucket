/* The BeadReader article's words in English. Other languages fill the same shape (./<lang>.tsx).
   The code keeps the images, ids and URLs. */
const en = {
  meta: {
    title: 'BeadReader | Braven Chiam',
    description: 'A private, invite-only book reader I built with Next.js, Supabase and Cloudflare R2, with access-code login, per-reader resume and themes, live presence, a content gate enforced in SQL, webtoons and shared reading stats.',
    ogDescription: 'A private, invite-only book reader with live presence, per-reader resume, a content gate enforced in SQL, webtoons and shared reading stats.',
  },
  ld: {
    headline: 'BeadReader',
    description: 'A private, invite-only online book reader built with Next.js, Supabase and Cloudflare R2, with access-code login through an HMAC-signed cookie, per-reader resume and themes, live presence, an explicit-content gate enforced in SQL, webtoons and a shared reading-stats dashboard.',
  },
  hero: {
    alt: 'BeadReader on three phones: the login screen, a chapter and the stats page',
    back: 'Back to projects',
    tag: 'Personal project',
    title: <>Bead<em>Reader</em></>,
    lead: 'BeadReader is a private online book reader for a few friends, where the admin publishes books in Markdown or as image webtoons and readers log in with one access code. The app remembers where each reader stopped, and readers can see who else is reading, send a wave or a short note, and compare progress on a shared stats dashboard.',
    builtWith: 'Built with',
    /** the key links */
    links: { github: 'GitHub', deploy: 'Deploy your own' },
  },
  chapters: 'Chapters',
  /** the chapter rail, by section id */
  rail: {
    room: 'Private access', library: 'Resume and themes', together: 'Reading together', gate: 'Chapter access',
    books: 'Text and webtoons', stats: 'Reading stats', instant: 'Offline and updates', stack: 'The stack',
  },
  room: {
    h: 'Private access',
    p: [
      'BeadReader is a private library for one admin and a few readers, and it has no passwords and no sign-up. Instead, a single access code is your identity, which decides whether you are the admin or a reader and whether you can see explicit chapters, and once you enter it, a signed cookie keeps you logged in.',
      'The admin creates each reader and hands them a code, and if the admin revokes that code, the reader is logged out on their next request.',
    ],
    alt: 'The BeadReader login screen with one access code field',
    caption: 'The login screen with its one access code field',
  },
  library: {
    h: 'Resume and themes',
    p: [
      'Opening a book jumps back to the chapter and scroll position you last reached. The position is stored as a fraction of the chapter rather than a pixel offset, so it still holds after a font size change, and if you stop mid-paragraph on your phone, you land in the same place on a laptop.',
      'BeadReader saves each reader\'s own background and text colour, font size and choice of a scrolling or paginated layout. The contents page marks each chapter you have opened, shows a progress bar on the one in progress and lets you mark a chapter as unread.',
    ],
    /** the two pictures: alt text and caption */
    figs: [
      { alt: 'The reading view in the paper theme', caption: 'The reading view in the paper theme' },
      { alt: 'A book\'s contents with per-reader progress', caption: 'The contents page with read tracking and a progress bar' },
    ],
  },
  together: {
    h: 'Reading together',
    p: [
      'I wanted to know when a friend was reading the same book. A green dot means they’re online. A ring around their avatar means they’re in this book, and the number tells me which chapter they’ve reached.',
      'Tap an avatar to send a wave or a note. It appears for a few seconds and is never saved. You can hide your own activity or add a profile photo, which the browser crops and compresses before upload.',
    ],
    alt: 'The menu for sending a wave or a note',
    caption: 'The menu for sending a wave or a short note',
  },
  gate: {
    h: 'Chapter access',
    p: 'The admin can restrict an entire chapter or a single passage. The SQL query checks each reader’s permissions before returning the text.',
    alt: 'A contents list with an explicit chapter marked',
    caption: 'A contents list with an explicit chapter marked, as a reader with access sees it',
  },
  books: {
    h: 'Text and webtoons',
    p: [
      'Each book is either text or a webtoon, which the admin chooses when creating it. Text books are written in Markdown with a side-by-side preview, and each chapter has its own draft and published state.',
      'For a webtoon, the admin picks a numbered folder of images, previews their order and uploads them straight from the browser to Cloudflare R2 with short-lived signed URLs. Readers then scroll through one gapless vertical strip, with the same resume, tracking and gating as a text book.',
    ],
    figs: [
      { alt: 'The admin books list', caption: 'The admin books list with text and webtoon books, both draft and published' },
      { alt: 'A webtoon chapter as a gapless vertical strip', caption: 'A webtoon chapter as one vertical strip' },
    ],
  },
  stats: {
    h: 'Reading stats',
    p: [
      'Readers who share their activity appear on a common dashboard that shows their total hours, books finished and reading streaks. A histogram shows what time of day people read, day by day, and tapping a reader opens a per-book, per-chapter breakdown of their time.',
      'Reading time only counts while you are actually reading, so it pauses when the tab loses focus or you go idle.',
    ],
    figs: [
      { alt: 'The reading-stats overview', caption: 'The stats overview with reading streaks' },
      { alt: 'A per-reader stats breakdown', caption: 'One reader\'s time broken down by book and chapter' },
    ],
  },
  instant: {
    h: 'Offline and updates',
    p: [
      'A service worker caches covers, artwork and static files on the device, never HTML or API responses, and the reader preloads the next chapter, so pages open fast and use less data. The Account page shows what is cached and how much space it uses, with one button to clear it.',
      'A public changelog and a what\'s-new popup, shown once for each version, explain new features, and a prompt to refresh appears whenever a newer build is deployed.',
    ],
    figs: [
      { alt: 'The account and storage panel', caption: 'The account page and on-device storage, with a clear-all button' },
      { alt: 'The in-app changelog', caption: 'The in-app changelog' },
    ],
  },
  stack: {
    h: 'The stack',
    p: [
      'BeadReader is a Next.js App Router app with Tailwind CSS v4, Supabase for Postgres and storage, and Cloudflare R2 for webtoon images, while the login uses my own short HMAC-signed cookie instead of Supabase Auth.',
      'Because the login is custom, all database access runs on the server with the Supabase service role, and every table has row-level security turned on with no policies, so the public key can read nothing. The explicit-content gate lives in the SQL query, and the one-click Vercel deploy sets up Supabase through the integration and runs the migrations during the build.',
    ],
  },
  modes: {
    full: { label: 'Full access', caption: 'Tap the blurred passage to read it.' },
    none: { label: 'No access', caption: 'The reader sees a prompt to request access. The server leaves the passage out of the response.' },
    cal: { label: 'Cal mode', caption: 'The surrounding paragraphs run together without a gap or a marker.' },
  },
};

export type BeadreaderCopy = typeof en;
export default en;
