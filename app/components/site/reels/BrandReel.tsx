'use client';

import { useId, useRef } from 'react';
import type { CSSProperties } from 'react';
import { CAMELLIA, PERISKOP, PROVERENO, ZHURKA } from './brandPaths';
import { useReel } from './useReel';
import './reels.css';

// Seconds each brand holds the panel: Provereno, Zhurka, Radio Periskop, Camellia.
const DURATIONS = [6.8, 5.8, 6.2, 7.4] as const;

// The brush that paints Provereno's tick into its wordmark, from the app's own intro.
const BRUSH = 'M10 24 L21 66 L44 56 L75 -14';

// Radio Periskop's two rows, each cut into the round speaker and its two slices, so the slices
// can leave the speaker one after another like sound. [x, width] of each cut, in logo units.
const LIME_CUTS: [string, number, number][] = [
  ['c', 90, 156.21],
  ['s1', 246.21, 63.64],
  ['s2', 309.85, 45],
];
const TEAL_CUTS: [string, number, number][] = [
  ['c', 198.91, 160],
  ['s1', 135.27, 63.64],
  ['s2', 95, 40.27],
];

// Where the blinking passes from the speaker to the first slice, and from the first slice to the
// second: three units inside the piece nearer the speaker. Each slice's straight edge lies on its
// cut, and its soft column of pixels there took half its light from the piece next door, so it
// stayed lit while the slice blinked. [speaker | slice 1, slice 1 | slice 2]
const BLINK_EDGES = {
  lime: [246.21 - 3, 309.85 - 3],
  teal: [198.91 + 3, 135.27 + 3],
} as const;

// Camellia's eight loose dots, clockwise round the sprig: centre x, centre y, radius.
const DOTS: [number, number, number][] = [
  [377.7, 235.3, 2.9],
  [465.4, 299.4, 4.35],
  [555, 250.2, 6.65],
  [703.6, 235.3, 5.95],
  [727.9, 309, 6.6],
  [533.8, 487.5, 5.95],
  [284.2, 375.4, 4.35],
  [254.1, 336, 6.65],
];

const i = (n: number) => ({ '--i': n }) as CSSProperties;

const Provereno = ({ uid }: { uid: string }) => (
  <div className='reel__scene scn-p'>
    <div className='p-board'>
      <div className='reel__em reel__stage p-stage'>
        <svg className='p-word' viewBox='0 0 333 49'>
          <g className='p-letters'>
            {PROVERENO.letters.map((d, k) => (
              <path key={d} d={d} className={`p-letter p-l${k}`} />
            ))}
          </g>
          <g className='p-pose'>
            <g transform='translate(111.21 0) scale(0.5025)'>
              <defs>
                <mask
                  id={`${uid}-brush`}
                  maskUnits='userSpaceOnUse'
                  x='-20'
                  y='-30'
                  width='120'
                  height='120'
                >
                  <path className='p-brush' pathLength={1} d={BRUSH} />
                </mask>
              </defs>
              <g fill='#0071E3' mask={`url(#${uid}-brush)`}>
                <path d={PROVERENO.small} />
                <path d={PROVERENO.big} />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
    <div className='reel__em p-splash'>
      <div className='p-mark'>
        <svg viewBox='0 0 79.28 71.75'>
          <path
            className='p-hole'
            fillRule='evenodd'
            d={`M-1500 -1500H1580V1580H-1500Z${PROVERENO.big}${PROVERENO.small}`}
          />
          <g className='p-plug'>
            <path d={PROVERENO.big} />
            <path d={PROVERENO.small} />
          </g>
        </svg>
        <svg viewBox='0 0 79.28 71.75' className='p-ink'>
          <path className='p-line' pathLength={1} d={PROVERENO.small} />
          <path
            className='p-line p-line--long'
            pathLength={1}
            d={PROVERENO.big}
          />
        </svg>
      </div>
    </div>
  </div>
);

// Zhurka is its wordmark alone: its orange fills the panel, the wordmark writes itself in white and
// a moment later turns black (2026-12-03, Petar).
const Zhurka = () => (
  <div className='reel__scene scn-z'>
    <div className='z-bg' />
    <div className='reel__em reel__stage z-stage'>
      <svg className='z-word' viewBox='0 0 815.93 196.89'>
        {ZHURKA.word.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </div>
  </div>
);

// A smooth wave across 500 units, so it can slide one period (100 units) and loop unseen.
function wave(amp: number) {
  let d = `M0 40 Q25 ${40 - amp} 50 40`;
  for (let x = 100; x <= 500; x += 50) d += ` T${x} 40`;
  return d;
}

const Periskop = ({ uid }: { uid: string }) => {
  // The pieces only bring the row on. Then it is one shape again, and its slices blink through a
  // mask: layered rects, a slice's level over the next one's, each ending a few units inside the
  // piece nearer the speaker.
  const row = (name: 'lime' | 'teal', cuts: typeof LIME_CUTS) => (
    <g className={`r-row r-row--${name}`}>
      <g className='r-parts'>
        {cuts.map(([part]) => (
          <g key={part} className={`r-part r-${part}`}>
            <path
              d={PERISKOP[name]}
              clipPath={`url(#${uid}-${name}-${part})`}
            />
          </g>
        ))}
      </g>
      <path
        className='r-whole'
        d={PERISKOP[name]}
        mask={`url(#${uid}-${name}-blink)`}
      />
    </g>
  );
  const blink = (name: 'lime' | 'teal') => {
    const [speaker, slice] = BLINK_EDGES[name];
    // Lime's speaker is on the left of its slices, teal's on the right.
    const toSpeaker = (edge: number) =>
      name === 'lime'
        ? { x: 80, width: edge - 80 }
        : { x: edge, width: 400 - edge };
    return (
      <mask
        key={name}
        id={`${uid}-${name}-blink`}
        maskUnits='userSpaceOnUse'
        x='80'
        y='340'
        width='320'
        height='320'
        colorInterpolation='sRGB'
      >
        <rect
          className={`r-m r-m--${name}-s2`}
          x='80'
          y='340'
          width='320'
          height='320'
        />
        <rect
          className={`r-m r-m--${name}-s1`}
          y='340'
          height='320'
          {...toSpeaker(slice)}
        />
        <rect className='r-m' y='340' height='320' {...toSpeaker(speaker)} />
      </mask>
    );
  };
  return (
    <div className='reel__scene reel__em scn-r'>
      <div className='r-bg' />
      <svg className='r-rings' viewBox='0 0 100 100'>
        {[0, 1, 2].map((k) => (
          <circle
            key={k}
            className='r-ring'
            cx='50'
            cy='50'
            r='50'
            style={i(k)}
          />
        ))}
      </svg>
      <svg className='r-wave' viewBox='0 0 400 80' preserveAspectRatio='none'>
        <path className='r-wave__line' d={wave(26)} />
        <path className='r-wave__line r-wave__line--b' d={wave(14)} />
      </svg>
      <div className='reel__em reel__stage r-stage'>
        <div className='r-col'>
          <svg className='r-logo' viewBox='95 345 810 310'>
            <defs>
              {[
                ...LIME_CUTS.map((c) => ['lime', ...c] as const),
                ...TEAL_CUTS.map((c) => ['teal', ...c] as const),
              ].map(([name, part, x, w]) => (
                <clipPath
                  key={`${name}-${part}`}
                  id={`${uid}-${name}-${part}`}
                  clipPathUnits='userSpaceOnUse'
                >
                  <rect x={x} y='340' width={w} height='320' />
                </clipPath>
              ))}
              {blink('lime')}
              {blink('teal')}
            </defs>
            {row('lime', LIME_CUTS)}
            {row('teal', TEAL_CUTS)}
            <g className='r-letters'>
              {[...PERISKOP.radio, ...PERISKOP.periskop].map((d, k) => (
                <path key={d} d={d} className='r-l' style={i(k)} />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Camellia = ({ uid }: { uid: string }) => (
  <div className='reel__scene reel__em scn-c'>
    <div className='c-bg' />
    <div className='c-fill' />
    <i className='c-ring' />
    <div className='reel__em reel__stage c-stage'>
      <svg className='c-logo' viewBox='105 200 790 600'>
        <defs>
          <radialGradient id={`${uid}-soft`}>
            <stop offset='.78' stopColor='#fff' />
            <stop offset='1' stopColor='#000' />
          </radialGradient>
          <mask
            id={`${uid}-grow`}
            maskUnits='userSpaceOnUse'
            x='105'
            y='200'
            width='790'
            height='600'
          >
            <circle
              className='c-grow'
              cx='437'
              cy='576'
              r='560'
              fill={`url(#${uid}-soft)`}
            />
          </mask>
        </defs>
        <g mask={`url(#${uid}-grow)`}>
          <path className='c-sprig' d={CAMELLIA.sprig} />
        </g>
        <g className='c-dots'>
          {DOTS.map(([x, y, r], k) => (
            <circle
              key={`${x}-${y}`}
              className='c-dot'
              style={i(k)}
              cx={x}
              cy={y}
              r={r}
            />
          ))}
        </g>
        <g className='c-word'>
          {CAMELLIA.letters.map((d, k) => (
            <path key={d} d={d} className='c-letter' style={i(k)} />
          ))}
        </g>
      </svg>
    </div>
  </div>
);

// Brand identity: four brands, each drawn from its own logo files and brought on the way the
// brand moves. Provereno starts as its app does, from a blue screen through its tick onto the
// app's navy, where its wordmark comes on; Zhurka's orange fills the panel and its wordmark writes
// itself in white, then turns black; Radio Periskop goes on air; Camellia's sprig grows in white on
// black, the black fills into its dark green, and its dots light one after another round the sprig.
// The logo stays white throughout (2026-12-03, Petar).
// From the Corals site (components/redesign/home/deck). It plays while active.
const BrandReel = ({ active = true }: { active?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const uid = `br${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  useReel(ref, DURATIONS, active);

  return (
    <div ref={ref} className='reel reel--brands' aria-hidden='true'>
      <Provereno uid={uid} />
      <Zhurka />
      <Periskop uid={uid} />
      <Camellia uid={uid} />
    </div>
  );
};

export default BrandReel;
