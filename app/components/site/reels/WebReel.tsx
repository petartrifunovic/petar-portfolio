'use client';

import { useEffect, useRef } from 'react';
import PaycanonScene from './PaycanonScene';
import ProverenoScene from './ProverenoScene';
import { useReel } from './useReel';
import './reels.css';

// Seconds each build holds the panel: the Provereno app, then the Paycanon dashboard.
const DURATIONS = [11.2, 12] as const;

// Web design and development: two builds drawn in code rather than shown as screenshots. In
// Provereno a service is found step by step, each step a card shot its own way, and the cards from
// its join section come in; then Paycanon's dashboard builds in perspective, scrolls down to its
// table and back up to its tiles, the first tile lifts off and draws its chart again, and the
// camera whips back up to the charts as it drops into the free place among them.
// From the Corals site (components/redesign/home/deck), shown here as a print in the hero's deck:
// it plays while its print is on top (active).
const WebReel = ({ active = true }: { active?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  useReel(ref, DURATIONS, active);

  // On a desktop Paycanon's dashboard leans toward the pointer, and the card that has lifted off
  // leans further. The reel lets the pointer through, so the panel under it listens.
  useEffect(() => {
    const reel = ref.current;
    const media = reel?.parentElement;
    const cam = reel?.querySelector<HTMLElement>('.pc-cam');
    const card = reel?.querySelector<HTMLElement>('.pc-float');
    if (!media || !cam || !card) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let over = false;
    let raf = 0;
    const lean = (el: HTMLElement, deg: number) => {
      const m = Math.hypot(x, y);
      el.style.rotate =
        m * deg < 0.01
          ? ''
          : `${(-y / m).toFixed(3)} ${(x / m).toFixed(3)} 0 ${(m * deg).toFixed(2)}deg`;
    };
    const step = () => {
      raf = 0;
      x += (tx - x) * 0.1;
      y += (ty - y) * 0.1;
      const lifted = parseFloat(getComputedStyle(card).getPropertyValue('--pc-float')) || 0;
      lean(cam, 7);
      lean(card, 22 * lifted);
      if (over || Math.abs(x) + Math.abs(y) > 0.002) raf = requestAnimationFrame(step);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    const onMove = (e: PointerEvent) => {
      const r = media.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      over = true;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      over = false;
      kick();
    };
    media.addEventListener('pointermove', onMove);
    media.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      media.removeEventListener('pointermove', onMove);
      media.removeEventListener('pointerleave', onLeave);
      cam.style.rotate = '';
      card.style.rotate = '';
    };
  }, []);

  return (
    <div ref={ref} className="reel reel--web" aria-hidden="true">
      <ProverenoScene />
      <PaycanonScene />
    </div>
  );
};

export default WebReel;
