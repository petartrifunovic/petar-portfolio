'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { portfolioItems } from '../portfolio/items';
import type { PortfolioItem } from '../portfolio/items';
import WorkView from './WorkView';
import { ArrowUpRight } from './icons';

/*
  The work page, as Möbius has its feed: three columns of works that never end, each drifting on
  its own, at its own pace and its own way (the middle one down). The wheel over a column moves
  that column and turns its drift the way the wheel went; over a picture the cursor becomes a
  round arrow. A click opens the work large in a dialog, where the arrows step through the rest.
  On a narrower screen, or without a mouse, the works stand in one column under a title and
  scroll with the page, in an order of their own (PHONE_FIRST, --m on each card).
*/

// Möbius's three columns: px per second, and the way each drifts (-1 up, 1 down)
const COLUMNS = [
  { speed: 50, dir: -1 },
  { speed: 75, dir: 1 },
  { speed: 25, dir: -1 },
];
// A column moves this much of a wheel's turn, and takes about this long to catch up, in ms
const WHEEL = 1.2;
const LAG = 60;
// A card brought into view by the keyboard stands this far below the top of its column
const INSET = 24;
// The columns move only where there is room for three of them and a mouse to turn them
const DESKTOP = '(min-width: 1200px) and (hover: hover) and (pointer: fine)';

// In one column (a phone) the works open with these pictures, in this order; the rest follow as
// they are in the list, and the laughing child (PHONE_LAST) closes it
const PHONE_FIRST = [
  'horse.jpg',
  'orange_mantis_macro_portrait.jpg',
  'sheep.jpg',
  'black_and_white.jpg',
  'raven.jpg',
  'portfolio_2.jpg',
  'blue_woman.jpg',
  'typewriter.jpg',
  'portfolio_4.jpg',
  'portfolio_5.jpg',
];
const PHONE_LAST = 'happy.jpg';

// Each work's place in that column, by its id
const phonePlace = (() => {
  const file = (item: PortfolioItem) => item.image.split('/').pop();
  const head = PHONE_FIRST.map((name) =>
    portfolioItems.find((item) => file(item) === name),
  ).filter((item): item is PortfolioItem => Boolean(item));
  const tail = portfolioItems.filter((item) => file(item) === PHONE_LAST);
  const rest = portfolioItems.filter(
    (item) => !head.includes(item) && !tail.includes(item),
  );
  return new Map([...head, ...rest, ...tail].map((item, at) => [item.id, at]));
})();

// Dealt round the columns, so that each holds a mix
const columns = COLUMNS.map((_, c) =>
  portfolioItems.filter((_, i) => i % COLUMNS.length === c),
);

type CardProps = {
  item: PortfolioItem;
  onOpen: (item: PortfolioItem) => void;
  first: boolean;
  // The loop's second copy: seen and clicked like the first, but skipped by Tab
  copy?: boolean;
};

// The picture opens the work for the mouse; the name is the button, for everyone
const Card = ({ item, onOpen, first, copy }: CardProps) => (
  <article
    className='feed__card'
    style={{ '--m': phonePlace.get(item.id) ?? 0 } as CSSProperties}
  >
    <div className='feed__img' data-cursor='view' onClick={() => onOpen(item)}>
      <Image
        src={item.image}
        alt=''
        width={item.width}
        height={item.height}
        sizes='(min-width: 1200px) 31vw, (min-width: 700px) 620px, 92vw'
        // the first of each column, and the first in the phone's order
        preload={first || (!copy && phonePlace.get(item.id) === 0)}
        draggable={false}
      />
    </div>
    <p className='feed__kind'>{item.kind}</p>
    <h2 className='feed__title'>
      <button
        type='button'
        tabIndex={copy ? -1 : undefined}
        onClick={() => onOpen(item)}
      >
        {item.title}
      </button>
    </h2>
    <p className='feed__about'>{item.description}</p>
    {item.site && (
      <a
        href={item.site}
        target='_blank'
        rel='noopener noreferrer'
        className='feed__site'
        tabIndex={copy ? -1 : undefined}
      >
        Visit website <ArrowUpRight className='h-4 w-4' />
      </a>
    )}
  </article>
);

const WorkFeed = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  // The work in the dialog stays set while the dialog fades out
  const [index, setIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const openRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const desktop = window.matchMedia(DESKTOP);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Each column: its track (the works twice over) and where it is, and is going, in px
    const cols = [...root.querySelectorAll<HTMLElement>('.feed__col')].flatMap(
      (el, i) => {
        const track = el.querySelector<HTMLElement>('.feed__track');
        const set = el.querySelector<HTMLElement>('.feed__set');
        if (!track || !set) return [];
        return [
          { el, track, set, ...COLUMNS[i], pos: 0, to: 0, h: 0, held: false },
        ];
      },
    );
    type Col = (typeof cols)[number];

    let raf = 0;
    let last = 0;

    // Where a track stands for a position: between -h and 0, so that one of its two copies
    // always fills the column, and a whole turn of the loop changes nothing on screen
    const wrap = (c: Col, pos: number) =>
      c.h ? -(((-pos % c.h) + c.h) % c.h) : 0;

    const measure = () =>
      cols.forEach((c) => {
        c.h = c.set.offsetHeight;
      });

    const paint = (c: Col) => {
      c.track.style.transform = `translate3d(0, ${wrap(c, c.pos).toFixed(2)}px, 0)`;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      const ease = 1 - Math.exp(-dt / LAG);
      // Still with reduced motion, and while a work is open
      const drift = !still.matches && !openRef.current;
      cols.forEach((c) => {
        if (drift && !c.held) c.to += (c.dir * c.speed * dt) / 1000;
        c.pos += (c.to - c.pos) * ease;
        // Keep the numbers small: whole turns of the loop
        if (c.h && Math.abs(c.to) > c.h * 64) {
          const turns = Math.trunc(c.to / c.h) * c.h;
          c.to -= turns;
          c.pos -= turns;
        }
        paint(c);
      });
    };

    // The wheel moves the column under the pointer and turns its drift the same way
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const c = cols.find((col) => col.el.contains(e.target as Node));
      if (!c) return;
      e.preventDefault();
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? c.el.clientHeight : 1;
      const d = e.deltaY * unit;
      if (!d) return;
      c.to -= d * WHEEL;
      c.dir = d > 0 ? -1 : 1;
    };

    // A card reached with the keyboard holds its column still and is brought into view
    const focusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      const c = cols.find((col) => col.el.contains(target));
      const card = target.closest<HTMLElement>('.feed__card');
      if (!c || !card || !c.h || !target.matches(':focus-visible')) return;
      c.held = true;
      const top = wrap(c, c.to) + card.offsetTop;
      if (top >= 0 && top + card.offsetHeight <= c.el.clientHeight) return;
      let move = Math.min(0, INSET - card.offsetTop) - wrap(c, c.to);
      move -= Math.round(move / c.h) * c.h;
      c.to += move;
    };

    const focusOut = (e: FocusEvent) => {
      const next = e.relatedTarget as Node | null;
      cols.forEach((c) => {
        if (!next || !c.el.contains(next)) c.held = false;
      });
    };

    const resize = new ResizeObserver(measure);

    const start = () => {
      measure();
      cols.forEach(paint);
      last = 0;
      raf = requestAnimationFrame(frame);
      cols.forEach((c) => resize.observe(c.set));
      root.addEventListener('wheel', wheel, { passive: false });
      root.addEventListener('focusin', focusIn);
      root.addEventListener('focusout', focusOut);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      root.removeEventListener('wheel', wheel);
      root.removeEventListener('focusin', focusIn);
      root.removeEventListener('focusout', focusOut);
      cols.forEach((c) => {
        c.track.style.transform = '';
        c.held = false;
      });
    };

    const sync = () => {
      stop();
      if (desktop.matches) start();
    };

    sync();
    desktop.addEventListener('change', sync);
    return () => {
      desktop.removeEventListener('change', sync);
      stop();
    };
  }, []);

  // The columns rest while the dialog is open
  useEffect(() => {
    openRef.current = isOpen;
  }, [isOpen]);

  const show = (item: PortfolioItem) => {
    setIndex(portfolioItems.indexOf(item));
    setIsOpen(true);
  };

  return (
    <>
      <div ref={rootRef} className='feed'>
        <div className='feed__head'>
          <h1 className='feed__h1'>Selected work</h1>
          <p className='feed__lead'>
            Web apps, dashboards, brand identities and app icons, designed and
            built from the first sketch to launch.
          </p>
        </div>

        <div className='feed__cols'>
          {columns.map((items, c) => (
            <div key={c} className='feed__col'>
              <div className='feed__track'>
                <div className='feed__set'>
                  {items.map((item, i) => (
                    <Card
                      key={item.id}
                      item={item}
                      onOpen={show}
                      first={i === 0}
                    />
                  ))}
                </div>
                {/* The same works again, only for the loop: hidden from screen readers and Tab */}
                <div className='feed__set' aria-hidden='true'>
                  {items.map((item) => (
                    <Card
                      key={item.id}
                      item={item}
                      onOpen={show}
                      first={false}
                      copy
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <WorkView
        index={index}
        setIndex={setIndex}
        open={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export default WorkFeed;
