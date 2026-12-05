'use client';

import { useEffect, useRef } from 'react';
import { LAND, LAND_POINTS } from './globe-land';

/*
  A halftone globe. The points of a Fibonacci sphere: on land a dot that shrinks toward the edge,
  at sea a fine grain, so the sphere reads as a screen print. It turns slowly eastward and a
  little further as the page scrolls, leans after the pointer, and marks Belgrade in green with a
  pulse. It draws only while on screen; with reduced motion it stands still, Belgrade in front.
*/

const TILT = 0.4; // rad the north pole leans toward the viewer
const SPEED = 0.045; // rad/s
const SCROLL_TURN = 0.0012; // rad per pixel scrolled
const LEAN_X = 0.35; // rad of turn at the edge of the screen
const LEAN_Y = 0.12; // rad of tilt at the top or bottom of the screen
const START = (34 * Math.PI) / 180; // longitude in front at the start: Belgrade a little left
const BELGRADE = { lat: (44.82 * Math.PI) / 180, lon: (20.46 * Math.PI) / 180 };
const PULSE = 2.4; // s between two rings

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** The sphere: latitude and longitude as sines and cosines, and whether each point is land. */
const buildPoints = () => {
  const bits = Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0));
  const n = LAND_POINTS;
  const cLat = new Float32Array(n);
  const sLat = new Float32Array(n);
  const cLon = new Float32Array(n);
  const sLon = new Float32Array(n);
  const land = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const lon = i * GOLDEN;
    sLat[i] = y;
    cLat[i] = Math.sqrt(1 - y * y);
    cLon[i] = Math.cos(lon);
    sLon[i] = Math.sin(lon);
    land[i] = (bits[i >> 3] >> (i & 7)) & 1;
  }
  return { n, cLat, sLat, cLon, sLon, land };
};

/** A CSS colour variable holding an RGB triplet ("3 20 28"), as an rgba() at the given alpha. */
const tone = (name: string) => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const [r, g, b] = raw.split(/[\s,]+/).map(Number);
  return (alpha: number) => `rgba(${r || 0},${g || 0},${b || 0},${alpha})`;
};

const Globe = ({ className = '' }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const points = buildPoints();
    let ink = tone('--title');
    let green = tone('--green');
    let raf = 0;
    let visible = false;
    let leanX = 0;
    let leanY = 0;
    let targetX = 0;
    let targetY = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      if (!width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.round(width * dpr);
      if (canvas.width !== size) {
        canvas.width = size;
        canvas.height = size;
      }

      const t = reduce ? 0 : (now - t0) / 1000;
      leanX += (targetX - leanX) * 0.05;
      leanY += (targetY - leanY) * 0.05;

      const R = size * 0.49;
      const c = size / 2;
      const lon0 = reduce
        ? BELGRADE.lon + 0.25
        : START - SPEED * t - window.scrollY * SCROLL_TURN + leanX;
      const tilt = TILT + leanY;
      const cl0 = Math.cos(lon0);
      const sl0 = Math.sin(lon0);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const step = Math.sqrt((4 * Math.PI) / points.n) * R; // spacing of the points, in front

      ctx.clearRect(0, 0, size, size);

      // Two passes, sea then land, one path each
      for (let pass = 0; pass < 2; pass++) {
        const onLand = pass === 1;
        ctx.beginPath();
        for (let i = 0; i < points.n; i++) {
          if (points.land[i] !== (onLand ? 1 : 0)) continue;
          // turn about the pole, then lean the pole toward the viewer
          const s = points.sLon[i] * cl0 - points.cLon[i] * sl0;
          const k = points.cLon[i] * cl0 + points.sLon[i] * sl0;
          const x = points.cLat[i] * s;
          const y = points.sLat[i];
          const z0 = points.cLat[i] * k;
          const z = y * st + z0 * ct;
          if (z <= 0.02) continue;
          const sy = y * ct - z0 * st;
          const px = c + x * R;
          const py = c - sy * R;
          const r = onLand
            ? step * 0.37 * (0.28 + 0.72 * Math.pow(z, 0.75))
            : step * 0.12 * (0.4 + 0.6 * z);
          ctx.moveTo(px + r, py);
          ctx.arc(px, py, r, 0, Math.PI * 2);
        }
        ctx.fillStyle = onLand ? ink(0.9) : ink(0.28);
        ctx.fill();
      }

      // Belgrade
      const s = Math.sin(BELGRADE.lon) * cl0 - Math.cos(BELGRADE.lon) * sl0;
      const k = Math.cos(BELGRADE.lon) * cl0 + Math.sin(BELGRADE.lon) * sl0;
      const bx = Math.cos(BELGRADE.lat) * s;
      const by = Math.sin(BELGRADE.lat);
      const bz0 = Math.cos(BELGRADE.lat) * k;
      const bz = by * st + bz0 * ct;
      if (bz > 0.05) {
        const px = c + bx * R;
        const py = c - (by * ct - bz0 * st) * R;
        const fade = Math.min(1, (bz - 0.05) / 0.2);
        for (let ring = 0; ring < 2; ring++) {
          const phase = (((t / PULSE + ring / 2) % 1) + 1) % 1;
          ctx.beginPath();
          ctx.arc(px, py, step * (0.6 + phase * 2.6), 0, Math.PI * 2);
          ctx.lineWidth = 1.5 * dpr;
          ctx.strokeStyle = green(fade * (1 - phase) * 0.9);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(px, py, step * 0.62, 0, Math.PI * 2);
        ctx.fillStyle = green(fade);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(now);
      if (!reduce) raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2 * LEAN_X;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2 * LEAN_Y;
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    // The theme toggle flips html.dark: take the colours again
    const theme = new MutationObserver(() => {
      ink = tone('--title');
      green = tone('--green');
      kick();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const resize = new ResizeObserver(kick);
    resize.observe(canvas);
    document.addEventListener('visibilitychange', kick);
    if (!reduce) window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      theme.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange', kick);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return (
    <div className={className} aria-hidden='true'>
      <canvas ref={canvasRef} className='block h-full w-full' />
    </div>
  );
};

export default Globe;
