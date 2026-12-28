/* The numbers behind the hero's reading: DrumNet's vote and drum cuts, copied from
   drumnet-data.ts, whose other 80 KB only the film needs. */
export const PROOF = {
  text: '0092.07',
  digit: [0, 0, 9, 2, 0, 7],
  dot: 4,
  conf: [0.981, 0.9492, 0.7146, 1.0, 0.9998, 0.9881],
  box: [383, 231, 140, 30],
  cuts: [12, 35, 58, 82, 105, 128, 152],
  weakest: 2,   // the drum with the lowest score, shown first
} as const;
