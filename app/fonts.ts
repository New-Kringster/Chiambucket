/*
  Which face each page's own CSS uses, as a class for the page's root element.
  The classes and the @font-face rules are at the top of public/mainstyle.css;
  the files are in public/fonts/, built by tools/fonts/build.py. Figtree,
  Newsreader and Nunito are under the SIL Open Font License. Figtree and Nunito
  are variable files, so one file carries every weight.

  next/font is not used: it put preload hints for the homepage's fonts in the
  homepage's prefetch payload, so every page that links to it downloaded them.
*/

/** the homepage */
export const homeSans = { variable: 'ff-hs' };
export const homeSerif = { variable: 'ff-hs-serif' };
/** the HomeLab page */
export const homelabSans = { variable: 'ff-hx' };
/** the archive */
export const archiveSans = { variable: 'ff-ar' };
export const archiveSerif = { variable: 'ff-ar-serif' };
/** the Stack-chan LiDAR article and its embed */
export const lidarSans = { variable: 'ff-ls' };
/** the Pip article (Nunito, the tablet's own face) */
export const pipSans = { variable: 'ff-pp' };
