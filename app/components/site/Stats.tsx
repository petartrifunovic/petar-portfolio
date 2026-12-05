'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowRight } from './icons';

/*
  The numbers, as Möbius shows its own: on the left the facts go by one screen at a time, on
  the right a figure as tall as half the screen stays put while they do, cut out of a photo.
  Its digits roll like a counter: from 00 up to the first number once the figure is well on
  screen, then on to the next one as its words come up, the photo changing with them. Back
  above the section, it returns to 00 so it counts again next time.
  On a narrow screen there is no room beside the words for a figure to stay, and none to go
  under it, so each fact has a figure of its own over its words instead, cut out of its own
  photo: it rolls up from 00 to its number once all of it is on screen, and back to 00 once it
  is below the screen again.
  The digits are a mask over the photos in an svg, so the photo shows through them on any
  ground, light or dark. Each column of digits is a strip that slides behind a window one digit
  tall, on a spring with no bounce (as measured on Möbius).
*/

type Stat = {
  value: number;
  title: [string, string];
  text: string;
  photo: string;
  cta: { label: string; href: string };
};

// A local image through the Next image optimiser, at a width it is allowed to make; in
// development the file as it is, since the optimiser is off there (next.config.ts)
const photo = (src: string, width: number) =>
  process.env.NODE_ENV === 'development'
    ? src
    : `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

const STATS: Stat[] = [
  {
    value: 15,
    title: ['15+ Years', 'of Experience'],
    text: 'Fifteen years of designing and building for the web, from first brand sites to full production systems. Long enough to know what lasts, and still curious about what comes next.',
    photo: photo('/yesrs_of_experience.jpg', 1080),
    cta: { label: 'See my work', href: '/work' },
  },
  {
    value: 30,
    title: ['30+ Countries', 'Worldwide'],
    text: 'More than 200 projects for clients across 30+ countries, from early-stage startups to established brands. Different markets and time zones, the same care from the first call to the final deploy.',
    photo: photo('/30_countries_worldwide.jpg', 1080),
    cta: { label: 'Get in touch', href: '#contact' },
  },
];

/*
  The figure, in svg units with the digits set at 1000: Archivo Black's figures are 703 tall
  with their overshoot and 16 below the line, so a slot of 740 holds one with a little air. The
  tens stand lower than the ones, as on Möbius, and the ones start where the tens end, close.
*/
const SLOT = 740;
const BASE = 714; // the baseline within a slot, to centre the figure in it
const ONES_X = 614;
const DROP = 127;
const VIEW_W = 1280;
const VIEW_H = DROP + SLOT + 3;

// Where the strips of a figure stand, in digits, and how far its photos have changed, in one
// of its states
type Stop = { tens: number; ones: number; photo: number };

// The figure that stays: 0 is 00 before the section, then one state per number. The ones only
// ever roll forwards as the number grows (15 to 30 runs on through 6, 7, 8, 9 to 0), as a
// counter would.
const STOPS: Stop[] = (() => {
  const stops = [{ tens: 0, ones: 0, photo: 0 }];
  let ones = 0;
  STATS.forEach(({ value }, index) => {
    ones += (value % 10) - (ones % 10) + (value % 10 < ones % 10 ? 10 : 0);
    stops.push({ tens: Math.floor(value / 10), ones, photo: index });
  });
  return stops;
})();

// A fact's own figure: 00, then its number. Where the number ends in 0 the ones go once all
// the way round (00 to 30 runs them through 1 to 9 to 0), so both columns roll.
const ownStops = (value: number): Stop[] => [
  { tens: 0, ones: 0, photo: 0 },
  { tens: Math.floor(value / 10), ones: value % 10 || 10, photo: 0 },
];

// A strip: enough digits for the furthest stop, and one to spare
const strip = (stops: Stop[], column: 'tens' | 'ones') =>
  Array.from(
    { length: Math.max(...stops.map((stop) => stop[column])) + 2 },
    (_, index) => index % 10,
  );

// The spring: critically damped, as fast as Möbius's (most of the way in about a second)
const OMEGA = 5.5;
// The count starts once the top of the figure is this far down the screen, and each number
// after the first comes up once the top of its words is this far down
const START_AT = 0.7;
const READ_AT = 0.75;
// A fact's own figure counts once its foot is this far down the screen, all of it in sight
const SEEN_AT = 0.95;

type Value = { at: number; speed: number; to: number };

type FigureProps = {
  // its own name, for its clip paths and its mask
  id: string;
  // which it is: all for the one that stays, else the index of the fact it belongs to
  figure: string;
  stops: Stop[];
  photos: string[];
  className: string;
  // where the figure sits in a box of another shape
  align: 'xMaxYMax' | 'xMinYMax';
};

// The digits as a mask over the photos, each photo after the first over the one before it
const Figure = ({ id, figure, stops, photos, className, align }: FigureProps) => (
  <svg
    className={className}
    viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    preserveAspectRatio={`${align} meet`}
    focusable='false'
    aria-hidden='true'
    data-figure={figure}
  >
    <defs>
      <clipPath id={`${id}-tens`}>
        <rect x='0' y={DROP} width={ONES_X + 70} height={SLOT} />
      </clipPath>
      <clipPath id={`${id}-ones`}>
        <rect x={ONES_X - 20} y='0' width={VIEW_W} height={SLOT} />
      </clipPath>
      <mask
        id={`${id}-mask`}
        maskUnits='userSpaceOnUse'
        x='0'
        y='0'
        width={VIEW_W}
        height={VIEW_H}
      >
        <g className='stats__glyphs' fill='#fff'>
          <g clipPath={`url(#${id}-tens)`}>
            <g data-strip='tens'>
              {strip(stops, 'tens').map((digit, index) => (
                <text key={index} x='0' y={DROP + index * SLOT + BASE}>
                  {digit}
                </text>
              ))}
            </g>
          </g>
          <g clipPath={`url(#${id}-ones)`}>
            <g data-strip='ones'>
              {strip(stops, 'ones').map((digit, index) => (
                <text key={index} x={ONES_X} y={index * SLOT + BASE}>
                  {digit}
                </text>
              ))}
            </g>
          </g>
        </g>
      </mask>
    </defs>
    <g mask={`url(#${id}-mask)`}>
      {photos.map((src, index) => (
        <image
          key={src}
          href={src}
          width={VIEW_W}
          height={VIEW_H}
          preserveAspectRatio='xMidYMid slice'
          opacity={index === 0 ? 1 : 0}
        />
      ))}
    </g>
  </svg>
);

const Stats = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const texts = [...root.querySelectorAll<HTMLElement>('[data-stat]')];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Each figure: its strips and photos, where they are going, and the state it shows
    const counters = [
      ...root.querySelectorAll<SVGSVGElement>('[data-figure]'),
    ].map((svg) => {
      const fact = svg.dataset.figure === 'all' ? -1 : Number(svg.dataset.figure);
      return {
        svg,
        fact,
        stops: fact < 0 ? STOPS : ownStops(STATS[fact].value),
        tensStrip: svg.querySelector<SVGGElement>('[data-strip="tens"]'),
        onesStrip: svg.querySelector<SVGGElement>('[data-strip="ones"]'),
        layers: [...svg.querySelectorAll<SVGImageElement>('image')],
        // the tens, the ones and the photo
        values: [0, 1, 2].map((): Value => ({ at: 0, speed: 0, to: 0 })),
        state: -1,
      };
    });
    type Counter = (typeof counters)[number];

    const paint = ({ tensStrip, onesStrip, layers, values }: Counter) => {
      const [tens, ones, mix] = values;
      tensStrip?.setAttribute('transform', `translate(0 ${-tens.at * SLOT})`);
      onesStrip?.setAttribute('transform', `translate(0 ${-ones.at * SLOT})`);
      // each photo after the first fades in over the one before it
      layers.forEach((layer, index) => {
        if (index === 0) return;
        const shown = Math.min(Math.max(mix.at - (index - 1), 0), 1);
        layer.setAttribute('opacity', shown.toFixed(3));
      });
    };

    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      let moving = false;
      for (const counter of counters) {
        let changed = false;
        for (const value of counter.values) {
          if (value.at === value.to && value.speed === 0) continue;
          changed = true;
          // the exact step of a critically damped spring
          const off = value.at - value.to;
          const fade = Math.exp(-OMEGA * dt);
          const push = value.speed + OMEGA * off;
          const next = (off + push * dt) * fade;
          value.speed = (value.speed - OMEGA * push * dt) * fade;
          value.at = value.to + next;
          if (Math.abs(next) > 0.0005 || Math.abs(value.speed) > 0.0005) {
            moving = true;
          } else {
            value.at = value.to;
            value.speed = 0;
          }
        }
        if (changed) paint(counter);
      }
      frame = moving ? requestAnimationFrame(step) : 0;
    };

    // The state a figure should be in for where it and the words are on the screen
    const want = (counter: Counter, screen: number) => {
      const box = counter.svg.getBoundingClientRect();
      // a fact's own: its number once all of it is in sight, 00 again once it is below the
      // screen, and in between what it shows, so that it does not roll back and forth at the
      // edge
      if (counter.fact >= 0) {
        if (box.top >= screen) return 0;
        return box.bottom <= screen * SEEN_AT ? 1 : Math.max(counter.state, 0);
      }
      // the one that stays: 00 until the section is in, and between there and the start it
      // keeps what it shows, for the same reason; then on to each number whose words are up
      if (root.getBoundingClientRect().top >= screen) return 0;
      let next =
        box.top <= screen * START_AT ? 1 : Math.max(0, Math.min(counter.state, 1));
      texts.forEach((text, index) => {
        if (index > 0 && text.getBoundingClientRect().top <= screen * READ_AT)
          next = index + 1;
      });
      return next;
    };

    const decide = () => {
      const screen = window.innerHeight;
      let start = false;
      for (const counter of counters) {
        // a figure the width does not show is left as it is
        if (!counter.svg.getClientRects().length) continue;
        const next = want(counter, screen);
        if (next === counter.state) continue;
        counter.state = next;
        const stop = counter.stops[next];
        const [tens, ones, mix] = counter.values;
        tens.to = stop.tens;
        ones.to = stop.ones;
        mix.to = stop.photo;
        if (still.matches) {
          for (const value of counter.values) {
            value.at = value.to;
            value.speed = 0;
          }
          paint(counter);
        } else {
          start = true;
        }
      }
      if (start && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    let ask = 0;
    const onScroll = () => {
      if (!ask)
        ask = requestAnimationFrame(() => {
          ask = 0;
          decide();
        });
    };
    decide();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(ask);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      id='numbers'
      className='stats light'
      aria-label='In numbers'
    >
      <div
        className='stats__art'
        style={{ gridRow: `1 / span ${STATS.length}` }}
      >
        <Figure
          id='stats'
          figure='all'
          stops={STOPS}
          photos={STATS.map((stat) => stat.photo)}
          className='stats__digits'
          align='xMaxYMax'
        />
      </div>

      {STATS.map((stat, index) => (
        // each fact in a row of its own, beside the figure that stays; on a narrow screen with
        // its own figure over its words
        <div
          key={stat.value}
          className='stats__item'
          style={{ gridRow: index + 1 }}
        >
          <Figure
            id={`stats-${index}`}
            figure={String(index)}
            stops={ownStops(stat.value)}
            photos={[stat.photo]}
            className='stats__own'
            align='xMinYMax'
          />
          <div className='stats__text' data-stat data-reveal>
            <h2 className='stats__title'>
              <span>{stat.title[0]}</span> <span>{stat.title[1]}</span>
            </h2>
            <p>{stat.text}</p>
            <Link href={stat.cta.href} className='btn btn--ink stats__go'>
              {stat.cta.label} <ArrowRight className='arrow' />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Stats;
