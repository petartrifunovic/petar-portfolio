'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ArrowRight } from './icons';

/*
  A small dot that trails the mouse pointer a little behind, as on the Möbius site; the pointer
  itself stays. Over anything marked data-cursor='view' (the pile of prints in the hero) it
  grows into a round black arrow. It takes the colour of the ground under it from data-tone, as
  the header does: ink on the cream and on the green sheet, paper on the black one.
  Only for a mouse; on touch screens there is nothing to trail.
*/

// How long the dot takes to catch up, in ms
const LAG = 70;

const CursorDot = () => {
  const ref = useRef<HTMLDivElement>(null);
  const recheck = useRef(() => {});
  const pathname = usePathname();

  useEffect(() => {
    const dot = ref.current;
    if (
      !dot ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    )
      return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    let x = 0;
    let y = 0;
    let toX = 0;
    let toY = 0;
    let shown = false;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      const k = still.matches ? 1 : 1 - Math.exp(-dt / LAG);
      x += (toX - x) * k;
      y += (toY - y) * k;
      dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (Math.abs(toX - x) + Math.abs(toY - y) > 0.2) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        last = 0;
      }
    };

    // What lies under the pointer: the pile, and the ground's tone
    const read = (under: Element | null) => {
      dot.classList.toggle('is-view', !!under?.closest('[data-cursor="view"]'));
      dot.dataset.tone =
        under?.closest<HTMLElement>('[data-tone]')?.dataset.tone ?? '';
      // A modal dialog lies over it in the top layer: keep out of the way
      dot.classList.toggle(
        'is-on',
        shown && !document.querySelector('dialog[open]'),
      );
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      toX = e.clientX;
      toY = e.clientY;
      if (!shown) {
        // It appears where the pointer is, not flying in from a corner
        x = toX;
        y = toY;
        shown = true;
      }
      read(e.target instanceof Element ? e.target : null);
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // The page also glides on under a pointer that keeps still
    let looking = 0;
    const scrolled = () => {
      if (!shown || looking) return;
      looking = requestAnimationFrame(() => {
        looking = 0;
        read(document.elementFromPoint(toX, toY));
      });
    };

    const leave = () => {
      shown = false;
      dot.classList.remove('is-on', 'is-view');
    };

    recheck.current = () => {
      if (shown) read(document.elementFromPoint(toX, toY));
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scrolled, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(looking);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', scrolled);
      document.documentElement.removeEventListener('mouseleave', leave);
      recheck.current = () => {};
    };
  }, []);

  // A new page comes in under a pointer that may not move: a click on the pile opens the works
  // with the pointer still where the pile was
  useEffect(() => {
    const frame = requestAnimationFrame(() => recheck.current());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div ref={ref} className='cursor' aria-hidden='true'>
      <span className='cursor__dot'>
        <ArrowRight className='cursor__arrow' />
      </span>
    </div>
  );
};

export default CursorDot;
