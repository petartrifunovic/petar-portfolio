'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { clamp, ease, flightAt, buzz, idler, lerpA, put, seg, type Point, type Pose } from './fly';

/*
  The first print in the hero's deck: the sea from the Corals portfolio, its title in white, and
  a fly. It flies in, lands on "scroll" and potters about there. Come near it with the pointer, or
  tap the sea, and it takes off, zigzags away from you and lands somewhere else; a few seconds
  later it goes back to the word. It only moves while its print is on top of the deck and on
  screen. The flight is the Corals portfolio's (components/redesign/portfolio/PortfolioScroll.tsx),
  run by the clock and the pointer here rather than by the scroll.
*/

const WORDS = ['Impossible', 'to', 'scroll', 'past.'];

// The angle the fly sits at on the word, head tipped a little to the left
const SETTLED = -16;
// How long it waits before flying in, once its print is first on top (the deck is dealt first)
const ARRIVE_AFTER = 1200;
// How long it stays away from the word after being chased off
const AWAY_FOR = [4000, 7000];

type Flight = {
  P: Point[];
  t0: number;
  dur: number;
  // Its heading once down, and whether it is coming in from off the picture
  endA: number;
  arrive: boolean;
  toWord: boolean;
  zig: number;
};

const SeaPrint = ({ active }: { active: boolean }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const landRef = useRef<HTMLSpanElement>(null);
  const flyRef = useRef<HTMLImageElement>(null);
  const activeRef = useRef(active);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = rootRef.current;
    const title = titleRef.current;
    const land = landRef.current;
    const fly = flyRef.current;
    if (!root || !title || !land || !fly) return;

    // Everything in the print's own px: offsets are untouched by the way the deck turns it
    const word = (): Point => ({
      x: title.offsetLeft + land.offsetLeft + land.offsetWidth * 0.5,
      y: title.offsetTop + land.offsetTop + land.offsetHeight * 0.34,
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const place = () => {
        const at = word();
        put(fly, at.x, at.y, SETTLED, 1, 0);
      };
      place();
      window.addEventListener('resize', place);
      return () => window.removeEventListener('resize', place);
    }

    let mode: 'wait' | 'fly' | 'sit' = 'wait';
    let flight: Flight | null = null;
    let seat: Pose = { x: 0, y: 0, a: SETTLED };
    let onWord = false;
    let pos: Point = { x: -999, y: -999 };
    let idle = idler();
    let sitUntil = 0;
    let arriveAt = 0;
    let raf = 0;
    let onScreen = false;

    const take = (T: Point, toWord: boolean, away: Point | null, t: number) => {
      const W = root.offsetWidth;
      const H = root.offsetHeight;
      const F = { ...pos };
      // Off away from whatever startled it, then round onto the new spot
      let dx = away ? F.x - away.x : 0;
      let dy = away ? F.y - away.y : -1;
      const l = Math.hypot(dx, dy) || 1;
      dx /= l;
      dy /= l;
      const lift = Math.min(W, H) * 0.3;
      const P = [
        F,
        { x: F.x + dx * lift, y: F.y + dy * lift - H * 0.06 },
        { x: T.x + (F.x < T.x ? -1 : 1) * W * 0.2, y: T.y - H * 0.18 },
        T,
      ];
      const dist = Math.hypot(T.x - F.x, T.y - F.y);
      flight = {
        P,
        t0: t,
        dur: clamp(650 + dist * 1.5, 850, 1500),
        endA: toWord ? SETTLED : (Math.random() * 2 - 1) * 40,
        arrive: false,
        toWord,
        zig: clamp(W * 0.03, 8, 18),
      };
      mode = 'fly';
    };

    // Somewhere else on the sea, as far as it can get from the pointer, clear of the arrow button
    // (top right) and the name tag (bottom left) that lie over the print
    const spotAwayFrom = (p: Point): Point => {
      const W = root.offsetWidth;
      const H = root.offsetHeight;
      let best: Point = { x: W * 0.5, y: H * 0.6 };
      let bestD = -1;
      for (let k = 0; k < 14; k++) {
        const c = { x: W * (0.14 + Math.random() * 0.72), y: H * (0.22 + Math.random() * 0.6) };
        const blocked = (c.x > W * 0.6 && c.y < H * 0.34) || (c.x < W * 0.55 && c.y > H * 0.78);
        const d = Math.hypot(c.x - p.x, c.y - p.y);
        if (!blocked && d > bestD) {
          best = c;
          bestD = d;
        }
      }
      return best;
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const W = root.offsetWidth;
      const H = root.offsetHeight;

      if (mode === 'wait') {
        if (!arriveAt) arriveAt = t + ARRIVE_AFTER;
        if (t < arriveAt) return;
        // In from beyond the bottom right corner, the way it comes in on the Corals portfolio
        const E = word();
        flight = {
          P: [
            { x: W * 1.08, y: H * 0.96 },
            { x: W * 0.66, y: H * 0.74 },
            { x: E.x + W * 0.45, y: E.y - H * 0.24 },
            E,
          ],
          t0: t,
          dur: 2300,
          endA: SETTLED,
          arrive: true,
          toWord: true,
          zig: clamp(W * 0.035, 10, 22),
        };
        mode = 'fly';
      }

      if (mode === 'fly' && flight) {
        const k = clamp((t - flight.t0) / flight.dur);
        const e = ease(k);
        // Coming in it is high at first and drops; chased off it rises, then comes down again
        const h = flight.arrive ? 1 - e : Math.pow(Math.sin(Math.PI * e), 0.7);
        const f = flightAt(flight.P, e, flight.zig, flight.arrive ? 7 : 5);
        const z = buzz(t, h);
        const a = lerpA(f.a, flight.endA, seg(e, 0.82, 1)) + z.a;
        pos = { x: f.x + z.x, y: f.y + z.y };
        put(fly, pos.x, pos.y, a, 1 + 0.45 * h, h);
        if (k >= 1) {
          mode = 'sit';
          onWord = flight.toWord;
          seat = { ...flight.P[3], a: flight.endA };
          idle = idler();
          sitUntil = onWord ? 0 : t + AWAY_FOR[0] + Math.random() * (AWAY_FOR[1] - AWAY_FOR[0]);
          flight = null;
        }
        return;
      }

      // Sitting; on the word it follows the word, should the print change size
      if (onWord) seat = { ...word(), a: SETTLED };
      const o = idle(t);
      pos = { x: seat.x + o.x, y: seat.y + o.y };
      put(fly, pos.x, pos.y, seat.a + o.a, 1, 0);
      if (!onWord && t > sitUntil) take(word(), true, null, t);
    };

    const sync = () => {
      const run = activeRef.current && onScreen && !document.hidden;
      if (run && !raf) raf = requestAnimationFrame(frame);
      if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    syncRef.current = sync;

    // Too close, or a tap on the sea: off it goes
    const reach = () => Math.max(46, root.offsetWidth * 0.15);
    const onMove = (e: PointerEvent) => {
      if (mode !== 'sit' || !raf) return;
      const p = { x: e.offsetX, y: e.offsetY };
      if (Math.hypot(p.x - pos.x, p.y - pos.y) < reach()) take(spotAwayFrom(p), false, p, performance.now());
    };
    const onDown = (e: PointerEvent) => {
      if (mode === 'wait' || !raf) return;
      const p = { x: e.offsetX, y: e.offsetY };
      take(spotAwayFrom(p), false, p, performance.now());
    };
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerdown', onDown);

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { rootMargin: '80px 0px' },
    );
    io.observe(root);
    document.addEventListener('visibilitychange', sync);

    return () => {
      syncRef.current = () => {};
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onDown);
      cancelAnimationFrame(raf);
    };
  }, []);

  // On top of the deck it moves; underneath it holds still where it is
  useEffect(() => {
    activeRef.current = active;
    syncRef.current();
  }, [active]);

  return (
    <div ref={rootRef} className='sea'>
      <Image
        className='sea__img'
        src='/hero/sea.jpg'
        alt='Dark teal water seen from above, white spray breaking across it'
        fill
        preload
        sizes='(max-width: 1023px) 70vw, 30vw'
      />
      <p ref={titleRef} className='sea__title' aria-hidden='true'>
        {WORDS.map((w, i) => (
          <Fragment key={w}>
            {i > 0 && ' '}
            <span ref={w === 'scroll' ? landRef : undefined} style={{ '--i': i } as CSSProperties}>
              {w}
            </span>
          </Fragment>
        ))}
      </p>
      <Image
        ref={flyRef}
        className='sea__fly'
        src='/hero/fly.png'
        alt=''
        width={200}
        height={214}
        sizes='54px'
      />
    </div>
  );
};

export default SeaPrint;
