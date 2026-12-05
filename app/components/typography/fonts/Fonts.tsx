import { Anton, Archivo, Herr_Von_Muellerhoff, Instrument_Sans } from 'next/font/google';

// Instrument Sans for text; Anton, tall and condensed, for the name; Archivo, stretched wide,
// for the other display type; Herr Von Muellerhoff for the signature in the hero.
// The variables sit on <html>, so Tailwind's font-sans and font-display can reach them.
export const fontFamily = Instrument_Sans({
  variable: '--font-instrument',
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  display: 'swap',
});

export const fontDisplay = Archivo({
  variable: '--font-archivo',
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  display: 'swap',
});

export const fontSign = Herr_Von_Muellerhoff({
  variable: '--font-sign',
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

export const fontName = Anton({
  variable: '--font-anton',
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});
