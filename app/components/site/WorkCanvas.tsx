'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { portfolioItems } from '../portfolio/items';
import type { PortfolioItem } from '../portfolio/items';
import { Close } from './icons';

/*
  The work page, as Möbius has it: the prints scattered over an endless sheet that goes round
  every TILE in both directions, over a big WORK that keeps still in the middle of the screen.
  The wheel or a trackpad moves the sheet either way, a drag pulls it and lets it glide on, and
  the arrow keys move it too. A click on a print opens it large, with its name and a few words.
  The places are Möbius's own, in px on a 1456 × 1047 screen, from its middle; everything scales
  with the screen (--s).
*/

type Spot = { id: number; x: number; y: number; wide?: boolean };

// The sheet repeats every TILE; a print stands STAND or lies LIE
const TILE = { w: 2600, h: 2300 };
const STAND = { w: 380, h: 507 };
const LIE = { w: 500, h: 375 };

// Top left corner of each print, from the middle of the screen
const SPOTS: Spot[] = [
  { id: 10, x: -528, y: -23.5 },
  { id: 5, x: 226, y: -506.5 },
  { id: 7, x: 96, y: 229.5 },
  { id: 1, x: -502, y: -828.5 },
  { id: 3, x: 36, y: -1107.5, wide: true },
  { id: 6, x: -1212, y: -302.5, wide: true },
  { id: 2, x: 686, y: 663.5, wide: true },
  { id: 4, x: -1048, y: -1104.5 },
  { id: 8, x: 798, y: -989.5 },
  { id: 12, x: -1152, y: 368.5 },
  { id: 9, x: 746, y: -115.5 },
  { id: 11, x: -502, y: 643.5 },
];

const byId = new Map(portfolioItems.map((item) => [item.id, item]));

// The sheet moves this much of a wheel's turn, and takes about this long to catch up, in ms
const WHEEL = 0.73;
const LAG = 90;
// A fling carries on for this long at the speed it was let go with (at most FASTEST px/ms)
const FLING = 220;
const FASTEST = 5;
// One press of an arrow key, in px, and the way each key goes
const STEP = 160;
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
// Moved further than this, a press is a drag, not a click
const SLOP = 6;

// The scale of the sheet: a 1456 × 1047 screen is 1. However large or small, the sheet stays
// big enough that a print always comes back in before the last one has gone.
const scaleFor = (w: number, h: number) => {
  const fit = Math.max(w / (TILE.w - LIE.w), h / (TILE.h - STAND.h)) * 1.02;
  const want =
    w < 700 ? 0.55 : Math.min(1.4, Math.max(0.6, w / 1456, h / 1047));
  return Math.max(fit, want);
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

const WorkCanvas = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDialogElement>(null);
  const dragged = useRef(false);
  const [open, setOpen] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prints = Array.from(
      stage.querySelectorAll<HTMLElement>('.wk__print'),
    ).map((el, i) => {
      const spot = SPOTS[i];
      const size = spot.wide ? LIE : STAND;
      return { el, x: spot.x, y: spot.y, w: size.w, h: size.h };
    });

    let s = 1;
    let cx = 0;
    let cy = 0;
    const at = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };

    const measure = () => {
      s = scaleFor(stage.clientWidth, stage.clientHeight);
      cx = stage.clientWidth / 2;
      cy = stage.clientHeight / 2;
      stage.style.setProperty('--s', s.toFixed(4));
    };

    // Each print goes round the sheet: once wholly off one side, it comes back in on the other
    const place = () => {
      const tw = TILE.w * s;
      const th = TILE.h * s;
      for (const p of prints) {
        const w = p.w * s;
        const h = p.h * s;
        const x = mod(cx + p.x * s - at.x + w, tw) - w;
        const y = mod(cy + p.y * s - at.y + h, th) - h;
        p.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    };

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      const k = still.matches ? 1 : 1 - Math.exp(-dt / LAG);
      at.x += (to.x - at.x) * k;
      at.y += (to.y - at.y) * k;
      if (Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.1) {
        at.x = to.x;
        at.y = to.y;
      }
      place();
      if (at.x !== to.x || at.y !== to.y) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        last = 0;
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const wheel = (e: WheelEvent) => {
      // A pinch (or ctrl and the wheel) still zooms the page
      if (e.ctrlKey) return;
      e.preventDefault();
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1;
      to.x += e.deltaX * unit * WHEEL;
      to.y += e.deltaY * unit * WHEEL;
      wake();
    };

    // Dragging: the sheet follows the pointer, and a fling carries it on a little
    let pointer: number | null = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let vx = 0;
    let vy = 0;

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || pointer !== null) return;
      pointer = e.pointerId;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
      lastT = e.timeStamp;
      vx = vy = 0;
      dragged.current = false;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dt = Math.max(e.timeStamp - lastT, 1);
      if (
        !dragged.current &&
        Math.hypot(e.clientX - startX, e.clientY - startY) > SLOP
      ) {
        dragged.current = true;
        stage.classList.add('is-dragging');
      }
      to.x -= dx;
      to.y -= dy;
      vx = 0.75 * (-dx / dt) + 0.25 * vx;
      vy = 0.75 * (-dy / dt) + 0.25 * vy;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = e.timeStamp;
      wake();
    };

    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      stage.classList.remove('is-dragging');
      if (!dragged.current) return;
      // A pointer that stopped before letting go is not flung
      if (!still.matches && e.timeStamp - lastT < 80) {
        const speed = Math.hypot(vx, vy);
        const cap = speed > FASTEST ? FASTEST / speed : 1;
        to.x += vx * cap * FLING;
        to.y += vy * cap * FLING;
        wake();
      }
      // The click that ends the drag comes straight after; any later one is a click again
      setTimeout(() => {
        dragged.current = false;
      });
    };

    // A print reached with Tab is brought to the middle of the screen if it is not wholly on it
    const focus = (e: FocusEvent) => {
      const print = (e.target as HTMLElement).closest<HTMLElement>(
        '.wk__print',
      );
      // (A print clicked with the mouse stays where it is)
      if (!print?.matches(':focus-visible')) return;
      const r = print.getBoundingClientRect();
      const inside =
        r.left >= 0 && r.top >= 0 && r.right <= cx * 2 && r.bottom <= cy * 2;
      if (inside) return;
      to.x = at.x + r.left + r.width / 2 - cx;
      to.y = at.y + r.top + r.height / 2 - cy;
      wake();
    };

    const keys = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (document.querySelector('dialog[open]')) return;
      // Not while typing, nor in the open menu
      const t = e.target as HTMLElement | null;
      if (t?.closest('input, textarea, select, [contenteditable="true"], .pop'))
        return;
      const step = ARROWS[e.key];
      if (!step) return;
      e.preventDefault();
      to.x += step[0] * STEP;
      to.y += step[1] * STEP;
      wake();
    };

    const resize = new ResizeObserver(() => {
      measure();
      place();
    });

    measure();
    place();
    stage.classList.add('is-ready');
    resize.observe(stage);
    stage.addEventListener('wheel', wheel, { passive: false });
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('focusin', focus);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('keydown', keys);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      stage.removeEventListener('wheel', wheel);
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('focusin', focus);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('keydown', keys);
    };
  }, []);

  // The large view opens as a modal dialog
  useEffect(() => {
    const view = viewRef.current;
    if (open && view && !view.open) view.showModal();
  }, [open]);

  const show = (item: PortfolioItem) => {
    // The end of a drag is not a click
    if (dragged.current) return;
    setOpen(item);
  };

  return (
    <>
      <div ref={stageRef} className='wk' data-lenis-prevent>
        <div className='wk__title'>
          <h1 className='wk__word'>Work</h1>
          <p className='wk__hint' aria-hidden='true'>
            scroll / drag
          </p>
        </div>

        {SPOTS.map((spot, index) => {
          const item = byId.get(spot.id);
          if (!item) return null;
          return (
            <button
              key={spot.id}
              type='button'
              className={spot.wide ? 'wk__print wk__print--wide' : 'wk__print'}
              style={{ '--n': index } as CSSProperties}
              onClick={() => show(item)}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes={
                  spot.wide
                    ? '(max-width: 700px) 60vw, 36vw'
                    : '(max-width: 700px) 46vw, 28vw'
                }
                preload={index < 4}
                loading='eager'
                draggable={false}
                className='object-cover'
              />
              <span className='wk__name' aria-hidden='true'>
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Outside the sheet, so a wheel or a drag over it does not move the prints */}
      <dialog
        ref={viewRef}
        className='wk-view'
        aria-labelledby='wk-view-title'
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A click on the dim ground around the card closes it
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {open && (
          <>
            <div className='wk-view__img'>
              <Image
                src={open.image}
                alt={open.title}
                fill
                sizes='(max-width: 1000px) 92vw, 1000px'
                className='object-cover'
              />
            </div>
            <div className='wk-view__text'>
              <h2 id='wk-view-title' className='wk-view__title'>
                {open.title}
              </h2>
              <p className='wk-view__about'>{open.description}</p>
            </div>
            <form method='dialog'>
              <button className='wk-view__close' aria-label='Close'>
                <Close className='h-5 w-5' />
              </button>
            </form>
          </>
        )}
      </dialog>
    </>
  );
};

export default WorkCanvas;
