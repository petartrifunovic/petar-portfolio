'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { cn } from '@/app/utils/cn';
import {
  buzz,
  clamp,
  ease,
  easeOut,
  flightAt,
  idler,
  lerp,
  lerpA,
  put,
  seg,
  type Point,
  type Pose,
} from './fly';

/*
  The sea in the hero, as on the Corals portfolio: dark water seen from above, "Impossible to
  scroll past." in white on it, and a fly. The fly hangs in the air low on the right; the first
  stretch of scroll flies it in a zigzag onto "scroll", where it sits and potters about, and
  scrolling back up sends it off again (components/redesign/portfolio/PortfolioScroll.tsx on the
  Corals site). Once it is down, come near it with the pointer, or tap the sea, and it takes off,
  lands somewhere away from you, and a few seconds later goes back to the word.

  The layout is the hero's: a print in the middle, the whole middle column, or the whole hero.
*/

export type SeaLayout = 'print' | 'column' | 'full';

const WORDS = ['Impossible', 'to', 'scroll', 'past.'];

// The angle the fly sits at on the word, head tipped a little to the left
const SETTLED = -16;
// How long it stays away from the word after being chased off
const AWAY_FOR = [4000, 7000];
// How long it takes to pick up the scroll's flight again, if the scroll takes over mid-chase
const BLEND_MS = 380;

const SIZES: Record<SeaLayout, string> = {
  print: '(max-width: 1023px) 86vw, 32vw',
  column: '(max-width: 1023px) 100vw, 34vw',
  full: '100vw',
};

type Chase = {
  P: Point[];
  t0: number;
  dur: number;
  endA: number;
  toWord: boolean;
  zig: number;
};

type Drawn = Pose & { s: number; h: number };

const HeroSea = ({ layout, className }: { layout: SeaLayout; className?: string }) => {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const landRef = useRef<HTMLSpanElement>(null);
  const flyRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const title = titleRef.current;
    const land = landRef.current;
    const fly = flyRef.current;
    if (!root || !title || !land || !fly) return;

    // Everything in the sea's own px, from its top left corner
    const word = (box: DOMRect): Point => {
      const w = land.getBoundingClientRect();
      return { x: w.left - box.left + w.width * 0.5, y: w.top - box.top + w.height * 0.34 };
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const place = () => {
        const at = word(root.getBoundingClientRect());
        put(fly, at.x, at.y, SETTLED, 1, 0);
      };
      place();
      window.addEventListener('resize', place);
      return () => window.removeEventListener('resize', place);
    }

    // Where it hangs before the scroll, below and to the right of the title, and the curve it
    // flies from there onto the word
    const path = (box: DOMRect, E: Point) => {
      const tt = title.getBoundingClientRect();
      const S = {
        x: Math.min(tt.right - box.left + tt.width * 0.12, box.width * 0.88),
        y: Math.min(tt.bottom - box.top + tt.height * 0.9, box.height * 0.86),
      };
      const d = Math.hypot(S.x - E.x, S.y - E.y);
      return {
        P: [S, { x: S.x - d * 0.33, y: S.y - d * 0.22 }, { x: E.x + d * 0.62, y: E.y - d * 0.42 }, E],
        zig: clamp(d * 0.05, 12, 24),
      };
    };

    let raf = 0;
    let last = 0;
    let q = -1;
    let landed = false;
    let idle = idler();
    let chase: Chase | null = null;
    let away: { seat: Pose; until: number } | null = null;
    let blend: { from: Drawn; t0: number } | null = null;
    let drawn: Drawn = { x: -999, y: -999, a: 0, s: 1, h: 0 };

    const take = (box: DOMRect, T: Point, toWord: boolean, from: Point | null, t: number) => {
      const F = { x: drawn.x, y: drawn.y };
      // Off away from whatever startled it, then round onto the new spot
      let dx = from ? F.x - from.x : 0;
      let dy = from ? F.y - from.y : -1;
      const l = Math.hypot(dx, dy) || 1;
      dx /= l;
      dy /= l;
      const lift = Math.min(box.width, box.height, 600) * 0.3;
      const dist = Math.hypot(T.x - F.x, T.y - F.y);
      chase = {
        P: [
          F,
          { x: F.x + dx * lift, y: F.y + dy * lift - lift * 0.2 },
          { x: T.x + (F.x < T.x ? -1 : 1) * dist * 0.4, y: T.y - lift * 0.6 },
          T,
        ],
        t0: t,
        dur: clamp(650 + dist * 1.5, 850, 1500),
        endA: toWord ? SETTLED : (Math.random() * 2 - 1) * 40,
        toWord,
        zig: clamp(dist * 0.04, 8, 18),
      };
      away = null;
    };

    // Somewhere else on the sea, as far from the pointer as it can find
    const spotAwayFrom = (box: DOMRect, p: Point): Point => {
      const W = box.width;
      const H = box.height;
      let best: Point = { x: W * 0.5, y: H * 0.6 };
      let bestD = -1;
      for (let k = 0; k < 14; k++) {
        const c = { x: W * (0.14 + Math.random() * 0.72), y: H * (0.22 + Math.random() * 0.6) };
        const d = Math.hypot(c.x - p.x, c.y - p.y);
        if (d > bestD) {
          best = c;
          bestD = d;
        }
      }
      return best;
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const vh = window.innerHeight;
      const box = root.getBoundingClientRect();
      const E = word(box);

      // How far along its flight the scroll has taken it. When the sea starts on screen, the
      // first stretch of scroll flies it in; further down the page, the sea coming up does.
      const startsOnScreen = box.top + window.scrollY < vh * 0.95;
      const p = startsOnScreen
        ? clamp(window.scrollY / (vh * 0.3))
        : clamp((vh * 0.95 - box.top) / (vh * 0.7));
      // It follows the scroll a beat behind, so a flick of the wheel is a glide and not a jump
      const dt = last ? Math.min(t - last, 100) : 0;
      last = t;
      q = q < 0 ? p : q + (p - q) * (1 - Math.exp(-dt / 140));
      if (Math.abs(p - q) < 0.001) q = p;
      const e = ease(q);

      let next: Drawn;
      if (e < 1) {
        // The scroll has it: if it was off on its own, it rejoins the scroll's flight smoothly
        if (chase || away) blend = { from: drawn, t0: t };
        chase = null;
        away = null;
        landed = false;
        const { P, zig } = path(box, E);
        const f = flightAt(P, e, zig, 7);
        const h = 1 - e;
        const z = buzz(t, h);
        next = {
          x: f.x + z.x,
          y: f.y + z.y,
          a: lerpA(f.a, SETTLED, seg(e, 0.82, 1)) + z.a,
          s: 1 + 0.45 * h,
          h,
        };
      } else if (chase) {
        const c: Chase = chase;
        const k = clamp((t - c.t0) / c.dur);
        const ek = ease(k);
        // Up, and down again
        const h = Math.pow(Math.sin(Math.PI * ek), 0.7);
        const f = flightAt(c.P, ek, c.zig, 5);
        const z = buzz(t, h);
        next = {
          x: f.x + z.x,
          y: f.y + z.y,
          a: lerpA(f.a, c.endA, seg(ek, 0.82, 1)) + z.a,
          s: 1 + 0.45 * h,
          h,
        };
        if (k >= 1) {
          chase = null;
          idle = idler();
          landed = c.toWord;
          away = c.toWord
            ? null
            : {
                seat: { ...c.P[3], a: c.endA },
                until: t + AWAY_FOR[0] + Math.random() * (AWAY_FOR[1] - AWAY_FOR[0]),
              };
        }
      } else if (away) {
        const o = idle(t);
        next = { x: away.seat.x + o.x, y: away.seat.y + o.y, a: away.seat.a + o.a, s: 1, h: 0 };
        if (t > away.until) take(box, E, true, null, t);
      } else {
        if (!landed) idle = idler();
        landed = true;
        const o = idle(t);
        next = { x: E.x + o.x, y: E.y + o.y, a: SETTLED + o.a, s: 1, h: 0 };
      }

      if (blend) {
        const k = easeOut(clamp((t - blend.t0) / BLEND_MS));
        const b: Drawn = blend.from;
        if (k < 1) {
          next = {
            x: lerp(b.x, next.x, k),
            y: lerp(b.y, next.y, k),
            a: lerpA(b.a, next.a, k),
            s: lerp(b.s, next.s, k),
            h: lerp(b.h, next.h, k),
          };
        } else blend = null;
      }

      drawn = next;
      put(fly, next.x, next.y, next.a, next.s, next.h);
    };

    // Too close, or a tap on the sea (not on a link or a button over it): off it goes. Only once
    // it is down, on the word or away from it.
    const startle = (e: PointerEvent, tap: boolean) => {
      if (!raf || chase || !(landed || away)) return;
      const box = root.getBoundingClientRect();
      const p = { x: e.clientX - box.left, y: e.clientY - box.top };
      if (p.x < 0 || p.y < 0 || p.x > box.width || p.y > box.height) return;
      if (tap) {
        if ((e.target as Element | null)?.closest?.('a, button, input, label')) return;
      } else {
        const reach = Math.max(56, fly.offsetWidth * 1.9);
        if (Math.hypot(p.x - drawn.x, p.y - drawn.y) > reach) return;
      }
      take(box, spotAwayFrom(box, p), false, p, performance.now());
      landed = false;
    };
    const onMove = (e: PointerEvent) => startle(e, false);
    const onDown = (e: PointerEvent) => startle(e, true);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    // Only while the sea is on screen and the tab is visible
    let onScreen = false;
    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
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
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <figure ref={rootRef} className={cn('sea', `sea--${layout}`, className)}>
      <div className='sea__drift'>
        <Image
          className='sea__img'
          src='/hero/sea.jpg'
          alt='Dark teal water seen from above, white spray breaking across it'
          fill
          preload
          sizes={SIZES[layout]}
        />
      </div>
      <p ref={titleRef} className='sea__title'>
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
        aria-hidden='true'
        width={200}
        height={214}
        sizes='54px'
        loading='eager'
      />
    </figure>
  );
};

export default HeroSea;
