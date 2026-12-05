/*
  The fly from the Corals portfolio (components/redesign/portfolio/PortfolioScroll.tsx): how it is
  drawn, how it flies a zigzag along a curve, how it hangs in the air and how it potters about
  once down. Used by the hero's sea (HeroSea.tsx) and the sea print (SeaPrint.tsx).
*/

export type Point = { x: number; y: number };
export type Pose = Point & { a: number };

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
// From angle a towards angle b the short way round
export const lerpA = (a: number, b: number, t: number) =>
  a + (((((b - a) % 360) + 540) % 360) - 180) * t;

// The fly: x, y its centre in px, a its heading in degrees (0 = head up), s its scale and h its
// height above the picture, 0..1. The shadow falls the same way whichever way the fly faces.
export const put = (el: HTMLElement, x: number, y: number, a: number, s: number, h: number) => {
  el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) rotate(${a.toFixed(1)}deg) scale(${s.toFixed(3)})`;
  const r = (-a * Math.PI) / 180;
  const ox = (1 + 10 * h) / s;
  const oy = (2 + 18 * h) / s;
  const lx = ox * Math.cos(r) - oy * Math.sin(r);
  const ly = ox * Math.sin(r) + oy * Math.cos(r);
  el.style.filter = `drop-shadow(${lx.toFixed(1)}px ${ly.toFixed(1)}px ${((1.5 + 9 * h) / s).toFixed(1)}px rgba(0,0,0,${(0.34 - 0.16 * h).toFixed(2)}))`;
};

const bezier = (P: Point[], t: number): Point => {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return {
    x: a * P[0].x + b * P[1].x + c * P[2].x + d * P[3].x,
    y: a * P[0].y + b * P[1].y + c * P[2].y + d * P[3].y,
  };
};

// A point on the curve, pushed sideways in a zigzag that dies down before the landing
const along = (P: Point[], t: number, zig: number, waves: number): Point => {
  const q = bezier(P, t);
  const q2 = bezier(P, Math.min(1, t + 0.004));
  const q1 = bezier(P, Math.max(0, t - 0.004));
  const dx = q2.x - q1.x;
  const dy = q2.y - q1.y;
  const l = Math.hypot(dx, dy) || 1;
  const w = Math.sin(t * Math.PI * waves) * zig * Math.pow(1 - t, 1.3) * Math.min(1, t * 6);
  return { x: q.x - (dy / l) * w, y: q.y + (dx / l) * w };
};

export const flightAt = (P: Point[], t: number, zig: number, waves: number): Pose => {
  const at = along(P, t, zig, waves);
  const end = t > 0.99;
  const near = along(P, end ? t - 0.01 : t + 0.01, zig, waves);
  const dx = end ? at.x - near.x : near.x - at.x;
  const dy = end ? at.y - near.y : near.y - at.y;
  return { ...at, a: (Math.atan2(dy, dx) * 180) / Math.PI + 90 };
};

// Hanging in the air
export const buzz = (t: number, h: number): Pose => ({
  x: (Math.sin(t * 0.021) * 5 + Math.sin(t * 0.057) * 1.6) * h,
  y: (Math.cos(t * 0.017) * 4 + Math.sin(t * 0.049) * 1.2) * h,
  a: Math.sin(t * 0.043) * 7 * h,
});

// Sitting: a small step, a turn, or rubbing its legs, every second or two
export const idler = () => {
  const still: Pose = { x: 0, y: 0, a: 0 };
  let o = still;
  let from = still;
  let to = still;
  let t0 = 0;
  let dur = 1;
  let next = 0;
  let rub = 0;
  return (t: number): Pose => {
    if (!next) next = t + 900;
    if (t > next) {
      from = o;
      t0 = t;
      const r = Math.random();
      if (r < 0.45) {
        to = {
          x: clamp(o.x + (Math.random() * 2 - 1) * 8, -12, 12),
          y: clamp(o.y + (Math.random() * 2 - 1) * 6, -9, 9),
          a: o.a,
        };
        dur = 180;
      } else if (r < 0.8) {
        to = { ...o, a: clamp(o.a + (Math.random() * 2 - 1) * 26, -34, 34) };
        dur = 140;
      } else {
        to = o;
        dur = 1;
        rub = t + 650;
      }
      next = t + 800 + Math.random() * 2200;
    }
    const k = easeOut(clamp((t - t0) / dur));
    o = { x: lerp(from.x, to.x, k), y: lerp(from.y, to.y, k), a: lerp(from.a, to.a, k) };
    return t < rub
      ? { x: o.x + Math.sin(t * 0.11) * 0.6, y: o.y, a: o.a + Math.sin(t * 0.09) * 2.2 }
      : o;
  };
};
