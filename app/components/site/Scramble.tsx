'use client';

import { Fragment, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

/*
  One sentence about the work, big and bold, that comes together as the page scrolls, as on the
  Möbius site. Its words start out scattered over the screen, overlapping, one or two still off
  its edges, and each slides into its place while the sentence rises from the foot of the screen
  to the middle (--k goes from 1 to 0, straight with the scroll). The first line is indented to
  the column of the two short paragraphs under it.
  On a phone the words start out less far to either side (--sx, see .scramble). With reduced
  motion, or before the script runs, the sentence just stands.
  The two paragraphs under it come in line by line: each line, as it rises into the foot of the
  screen, goes from a trace to ink and up into its place (--p from 0 to 1, straight with the
  scroll, back again going up). With reduced motion, or before the script runs, they just stand.
*/

// Each word, and how far from its place it starts, in em of the sentence: Möbius's own scatter
const WORDS: [word: string, x: number, y: number][] = [
  ['I', -11.88, 1.63],
  ['bring', 1.45, 1.23],
  ['design', 8.17, 8.87],
  ['and', 5.09, 5.43],
  ['engineering', 3.15, -2.05],
  ['together,', -2.38, 2.32],
  ['turning', 11.24, -4.41],
  ['ideas', 4.22, -7.05],
  ['into', 0.1, 8.59],
  ['products', -5.27, -9.3],
  ['and', -9.92, 1.42],
  ['complexity', -7.1, 5.4],
  ['into', 6.5, 2.11],
  ['clarity.', 1.2, -5.52],
];

// A paragraph line starts to come in when its top is this far down the screen (three quarters,
// so it is well in view as it fills), and is in place LINES lines of text higher
const START = 0.75;
const LINES = 3;

const PARAGRAPHS = [
  'I keep the process clear, close and focused. I see the work through from the first sketch to the final deploy, so nothing gets lost between design and code, and every decision has a reason behind it.',
  'Fifteen years and more than 200 projects later, the approach is still the same: listen first, keep it simple, and build things that hold up in everyday use long after launch.',
];

type Line = { top: number; words: HTMLElement[]; last: number };

/** The paragraphs' words, grouped by the line the wrap puts them on (their offsetTop in the box) */
const measure = (box: HTMLElement): Line[] => {
  const lines = new Map<number, Line>();
  box.querySelectorAll<HTMLElement>('.scramble__word').forEach((word) => {
    const top = word.offsetParent === box ? word.offsetTop : word.offsetTop - box.offsetTop;
    const line = lines.get(top) ?? { top, words: [], last: -1 };
    line.words.push(word);
    lines.set(top, line);
  });
  return [...lines.values()];
};

const Scramble = () => {
  const lineRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = textRef.current;
    if (!box) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lines = measure(box);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (still.matches) {
        lines.forEach((line) => {
          line.last = -1;
          line.words.forEach((word) => word.style.removeProperty('--p'));
        });
        return;
      }
      const height = window.innerHeight;
      const boxTop = box.getBoundingClientRect().top;
      const span = LINES * parseFloat(getComputedStyle(box.firstElementChild!).lineHeight);
      lines.forEach((line) => {
        const t = Math.min(1, Math.max(0, (height * START - boxTop - line.top) / span));
        const p = Math.round(t * t * (3 - 2 * t) * 1000) / 1000;
        if (p === line.last) return;
        line.last = p;
        line.words.forEach((word) => word.style.setProperty('--p', String(p)));
      });
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // the wrap moves with the width and with the font's arrival: group the words again
    const regroup = () => {
      lines.forEach((line) => line.words.forEach((word) => word.style.removeProperty('--p')));
      lines = measure(box);
      ask();
    };

    update();
    document.fonts?.ready.then(regroup);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', regroup);
    still.addEventListener('change', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', regroup);
      still.removeEventListener('change', ask);
    };
  }, []);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = -1;

    const update = () => {
      frame = 0;
      if (still.matches) {
        if (last !== -1) line.style.removeProperty('--k');
        last = -1;
        return;
      }
      // 1 while the sentence is still below the screen, 0 once its top has risen to the middle
      const half = window.innerHeight / 2;
      const top = line.getBoundingClientRect().top;
      const k = Math.min(1, Math.max(0, (top - half) / half));
      if (k === last) return;
      last = k;
      line.style.setProperty('--k', k.toFixed(4));
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    still.addEventListener('change', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      still.removeEventListener('change', ask);
    };
  }, []);

  return (
    <section
      id='approach'
      className='scramble light'
      aria-labelledby='approach-title'
    >
      <h2 ref={lineRef} id='approach-title' className='scramble__line'>
        {WORDS.map(([word, x, y], index) => (
          <Fragment key={index}>
            <span
              className='scramble__w'
              style={{ '--x': `${x}em`, '--y': `${y}em` } as CSSProperties}
            >
              {word}
            </span>
            {index < WORDS.length - 1 && ' '}
          </Fragment>
        ))}
      </h2>

      <div ref={textRef} className='scramble__text'>
        {PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>
            {paragraph.split(' ').map((word, index) => (
              <Fragment key={index}>
                {index > 0 && ' '}
                <span className='scramble__word'>{word}</span>
              </Fragment>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
};

export default Scramble;
