'use client';

import { useEffect, useRef } from 'react';

/*
  A string tied between two cards. Its ends are the knots ([data-knot]) on the cards either side,
  so it follows them as a card tilts. It hangs with a little slack, stirs in a slow breeze, swings
  when the page starts or stops scrolling, and gives when the pointer runs through it.
  Every few seconds a signal runs along it to the next card, and the knots' halos swell as it
  leaves and arrives; the strings take turns from left to right (`order`).
  The motion is two damped springs: one for the sag, one for the belly's shift to the side. The
  string is drawn as the curve from knot to knot through the belly, stopping at the rings.
*/

const SAG = 0.12; // the sag at rest, as a share of the distance between the knots
const SAG_HZ = 1.7; // how fast the sag springs back
const SWAY_HZ = 1.15; // how fast the belly swings to the side
const DAMPING = 0.12; // share of critical damping, for both springs
const BREEZE_SIDE = 3; // px
const BREEZE_SAG = 0.9; // px
const KICK = 0.05; // share of a change in the knots' speed the belly keeps
const MAX_KICK = 80; // px/s
const REACH = 16; // how near the pointer must pass to move the string, px
const PUSH = 0.2; // share of the pointer's speed the string takes up
const MAX_PUSH = 90; // px/s
const MAX_SPEED = 130; // px/s: however it is pushed, it only ever swings a little

const ROUND = 5.2; // s: one round of signals along every string
const STAGGER = 1.5; // s between one string's signal and the next one's
const RUN = 1.2; // s: a signal's run from knot to knot

type Point = { x: number; y: number };
type Ring = Point & { r: number };

const clamp = (value: number, max: number) => Math.max(-max, Math.min(max, value));

/** Centre and radius of a knot, on screen. */
const ring = (el: Element): Ring => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
};

/** The point at t on the curve from a to b with control point q. */
const along = (a: Point, q: Point, b: Point, t: number): Point => {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * q.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * q.y + t * t * b.y,
  };
};

/** Shortest distance from p to the segment from a to b. */
const toSegment = (p: Point, a: Point, b: Point) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  const t = length
    ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length))
    : 0;
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** The halo behind a knot swells and fades once. */
const pulse = (halo: Element | null) =>
  halo?.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(2.2)', opacity: 0 },
    ],
    { duration: 1100, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  );

const Rope = ({ order = 0 }: { order?: number }) => {
  const boxRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const signalRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const line = lineRef.current;
    const signal = signalRef.current;
    const from = box?.previousElementSibling?.querySelector('[data-knot="end"]');
    const to = box?.nextElementSibling?.querySelector('[data-knot="start"]');
    if (!box || !line || !signal || !from || !to) return;

    // The belly, below and beside the middle of the two knots; it starts taut and drops.
    let sag = 0;
    let sagV = 0;
    let side = 0;
    let sideV = 0;

    // Draws the string between the rings (the piece of the curve outside them) and, while one
    // is under way, the signal at `run` (0 to 1) along it. In the box's own coordinates.
    const draw = (a: Ring, b: Ring, run: number | null) => {
      const o = box.getBoundingClientRect();
      const A = { x: a.x - o.left, y: a.y - o.top };
      const B = { x: b.x - o.left, y: b.y - o.top };
      const Q = { x: (A.x + B.x) / 2 + 2 * side, y: (A.y + B.y) / 2 + 2 * sag };
      const span = Math.hypot(B.x - A.x, B.y - A.y) || 1;
      const t0 = Math.min(0.45, a.r / span);
      const t1 = 1 - Math.min(0.45, b.r / span);
      const start = along(A, Q, B, t0);
      const end = along(A, Q, B, t1);
      // Control point of the same curve cut down to [t0, t1]
      const c = {
        x: (1 - t0) * (1 - t1) * A.x + ((1 - t0) * t1 + t0 * (1 - t1)) * Q.x + t0 * t1 * B.x,
        y: (1 - t0) * (1 - t1) * A.y + ((1 - t0) * t1 + t0 * (1 - t1)) * Q.y + t0 * t1 * B.y,
      };
      line.setAttribute(
        'd',
        `M${start.x.toFixed(1)} ${start.y.toFixed(1)}Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
      );

      if (run === null) {
        signal.setAttribute('opacity', '0');
        return;
      }
      const p = along(A, Q, B, t0 + (t1 - t0) * run);
      signal.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      signal.setAttribute('opacity', Math.min(1, run / 0.12, (1 - run) / 0.12).toFixed(2));
    };

    const restSag = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y) * SAG;

    // Without motion the string just hangs, redrawn when the layout changes; no signals.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const place = () => {
        const a = ring(from);
        const b = ring(to);
        sag = restSag(a, b);
        draw(a, b, null);
      };
      place();
      const ro = new ResizeObserver(place);
      ro.observe(box.parentElement ?? box);
      return () => ro.disconnect();
    }

    const fromHalo = from.querySelector('.knot__halo');
    const toHalo = to.querySelector('.knot__halo');
    const kSag = (2 * Math.PI * SAG_HZ) ** 2;
    const cSag = 2 * DAMPING * Math.sqrt(kSag);
    const kSide = (2 * Math.PI * SWAY_HZ) ** 2;
    const cSide = 2 * DAMPING * Math.sqrt(kSide);
    const phase = Math.random() * Math.PI * 2;

    let raf = 0;
    let last = 0;
    let lastMid: Point | null = null;
    let lastVel: Point | null = null;
    let lastRound: number | null = null;
    let pointer: Point | null = null; // where the pointer is
    let trail: Point | null = null; // where it was at the last frame

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      if (dt <= 0) return;

      const a = ring(from);
      const b = ring(to);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };

      // The belly keeps its speed when the knots change theirs: the page scrolling, a card tilting.
      if (lastMid) {
        const vel = { x: (mid.x - lastMid.x) / dt, y: (mid.y - lastMid.y) / dt };
        if (lastVel) {
          sideV += clamp((lastVel.x - vel.x) * KICK, MAX_KICK);
          sagV += clamp((lastVel.y - vel.y) * KICK, MAX_KICK);
        }
        lastVel = vel;
      }
      lastMid = mid;

      // The pointer, passing through the string, carries it along.
      if (pointer && trail && pointer !== trail) {
        const q = { x: mid.x + 2 * side, y: mid.y + 2 * sag };
        let nearest = Infinity;
        let nearestAt = 0.5;
        for (let t = 0.1; t < 0.95; t += 0.1) {
          const d = toSegment(along(a, q, b, t), trail, pointer);
          if (d < nearest) {
            nearest = d;
            nearestAt = t;
          }
        }
        if (nearest < REACH) {
          const weight = Math.sin(Math.PI * nearestAt) * (1 - nearest / REACH);
          sideV += clamp(((pointer.x - trail.x) / dt) * PUSH * weight * 0.5, MAX_PUSH);
          sagV += clamp(((pointer.y - trail.y) / dt) * PUSH * weight, MAX_PUSH);
        }
      }
      trail = pointer;
      sagV = clamp(sagV, MAX_SPEED);
      sideV = clamp(sideV, MAX_SPEED);

      // Two damped springs, with a slow breeze stirring both.
      const t = now / 1000;
      const breezeSide =
        BREEZE_SIDE *
        kSide *
        (0.65 * Math.sin(1.3 * t + phase) + 0.35 * Math.sin(2.9 * t + 2.3 * phase));
      const breezeSag = BREEZE_SAG * kSag * Math.sin(1.7 * t + 0.7 * phase);
      const rest = restSag(a, b);
      const steps = Math.ceil(dt * 120);
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        sagV += (kSag * (rest - sag) - cSag * sagV + breezeSag) * h;
        sag += sagV * h;
        sideV += (-kSide * side - cSide * sideV + breezeSide) * h;
        side += sideV * h;
      }

      // The signal: on the same clock for every string, each one's run a little after the last.
      const round = (((t - order * STAGGER) % ROUND) + ROUND) % ROUND;
      if (lastRound !== null) {
        if (round < lastRound) pulse(fromHalo); // a new round: it leaves
        if (lastRound < RUN && round >= RUN) pulse(toHalo); // it arrives
      }
      lastRound = round;

      draw(a, b, round < RUN ? easeInOut(round / RUN) : null);
    };

    const onPointer = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };

    const start = () => {
      if (raf) return;
      last = 0;
      lastMid = null;
      lastVel = null;
      lastRound = null;
      trail = null;
      raf = requestAnimationFrame(frame);
      window.addEventListener('pointermove', onPointer, { passive: true });
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener('pointermove', onPointer);
    };

    // Only moves while it is on screen; hidden (below lg) it never starts.
    const io = new IntersectionObserver((entries) =>
      entries[entries.length - 1].isIntersecting ? start() : stop(),
    );
    io.observe(box);
    return () => {
      io.disconnect();
      stop();
    };
  }, [order]);

  return (
    <span
      ref={boxRef}
      aria-hidden='true'
      className='pointer-events-none relative z-10 hidden w-11 self-stretch text-title lg:block'
    >
      <svg className='absolute inset-0 h-full w-full overflow-visible'>
        <path
          ref={lineRef}
          fill='none'
          stroke='currentColor'
          strokeWidth={1.5}
          strokeLinecap='round'
        />
        {/* Ringed like the knots, so it still reads over a card's green glow */}
        <g ref={signalRef} opacity={0} className='fill-green'>
          <circle r={8} opacity={0.25} />
          <circle r={3.75} stroke='currentColor' strokeWidth={1.5} />
        </g>
      </svg>
    </span>
  );
};

export default Rope;
