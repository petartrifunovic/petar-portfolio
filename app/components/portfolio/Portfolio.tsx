'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '../site/icons';
import WorkView from '../site/WorkView';
import { portfolioItems, type PortfolioItem } from './items';

/*
  The work, laid out as Möbius lays out its own: every picture whole, in its own shape, scattered
  high and low over a stage the height of the screen, with the title large in the middle under
  them. The stage stays on screen while the page scrolls on, and the scroll carries the pictures
  sideways across it; once the last has gone by, the page moves on to what follows, so nothing
  ever stands in the way of going down. A project's name comes over its picture under the mouse
  (always, on a touch screen), its letters rising one after another into their line as on Möbius,
  and a picture opens the project in the same dialog as on the page of works.
  With reduced motion, or before the script runs, the pictures sit in a row that scrolls sideways
  by itself instead.
*/

// The first six; all of them are on the page of works (/work)
const SHOWN = 6;

// The title is at its faintest once the row has gone this share of a screen across
const FADE = 0.6;

// Every picture the same size: this share of the room under the header tall
const HEIGHT = 0.64;
// In turn: where each picture stands in the room left over (0 at the top, 1 at the foot)
const SCATTER = [0.12, 0.92, 0.3, 0.75, 0, 0.85];

// The name letter by letter, each word kept whole, each letter with its place in the name (--i)
const Letters = ({ text }: { text: string }) => {
  const words = text.split(' ');
  return words.map((word, w) => {
    const start = words.slice(0, w).join('').length;
    return (
      <Fragment key={w}>
        {w > 0 && ' '}
        <span className='reel__word'>
          {[...word].map((letter, i) => (
            <span
              key={i}
              className='reel__ch'
              style={{ '--i': start + i } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      </Fragment>
    );
  });
};

const Portfolio = ({ title }: { title?: ReactNode }) => {
  // The work in the dialog, by its place among all of them; it stays set while the dialog fades out
  const [index, setIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const reelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  const open = (item: PortfolioItem) => {
    setIndex(portfolioItems.indexOf(item));
    setIsOpen(true);
  };

  // The scroll carries the row sideways: as far across as the reel has been scrolled down
  useEffect(() => {
    const reel = reelRef.current;
    const track = trackRef.current;
    const stage = track?.parentElement?.parentElement;
    if (!reel || !track || !stage) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let travel = 0;
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (!travel) return;
      const run = reel.offsetHeight - stage.offsetHeight;
      const done =
        run > 0
          ? Math.min(1, Math.max(0, -reel.getBoundingClientRect().top / run))
          : 0;
      track.style.transform = `translate3d(${(-done * travel).toFixed(1)}px, 0, 0)`;
      // the title fades as the row goes by
      const fade = Math.min(1, (done * travel) / (stage.clientWidth * FADE));
      reel.style.setProperty('--fade', fade.toFixed(3));
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const measure = () => {
      if (still.matches) {
        reel.dataset.pin = 'off';
        reel.style.removeProperty('--travel');
        reel.style.removeProperty('--fade');
        track.style.transform = '';
        travel = 0;
        return;
      }
      reel.dataset.pin = 'on';
      travel = Math.max(0, track.offsetWidth - stage.clientWidth);
      reel.style.setProperty('--travel', `${travel}px`);
      ask();
    };

    // A picture reached with the keyboard is scrolled to, so that it is never off the stage
    const focusIn = (e: FocusEvent) => {
      if (!travel) return;
      const item = (e.target as HTMLElement).closest<HTMLElement>('li');
      if (!item) return;
      const run = reel.offsetHeight - stage.offsetHeight;
      const want =
        item.offsetLeft + item.offsetWidth / 2 - stage.clientWidth / 2;
      const done = Math.min(1, Math.max(0, want / travel));
      const top =
        window.scrollY + reel.getBoundingClientRect().top + done * run;
      window.scrollTo({ top, behavior: 'instant' });
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    resize.observe(stage);
    window.addEventListener('scroll', ask, { passive: true });
    still.addEventListener('change', measure);
    track.addEventListener('focusin', focusIn);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', ask);
      still.removeEventListener('change', measure);
      track.removeEventListener('focusin', focusIn);
    };
  }, []);

  const shownItems = portfolioItems.slice(0, SHOWN);

  return (
    <>
      <div ref={reelRef} className='reel' data-pin='off'>
        <div className='reel__stage'>
          {title && (
            <div className='reel__title'>
              {title}
              <p className='reel__hint' aria-hidden='true'>
                Scroll <ArrowRight />
              </p>
            </div>
          )}
          <div className='reel__run'>
            <ul ref={trackRef} className='reel__track'>
              {shownItems.map((item, index) => {
                return (
                  <li
                    key={item.id}
                    className='reel__item'
                    style={
                      {
                        '--h': HEIGHT,
                        '--f': SCATTER[index % SCATTER.length],
                        '--ar': `${item.width} / ${item.height}`,
                      } as CSSProperties
                    }
                  >
                    {/* over the picture the cursor turns into the round arrow (CursorDot) */}
                    <button
                      type='button'
                      className='reel__pic'
                      data-cursor='view'
                      aria-haspopup='dialog'
                      onClick={() => open(item)}
                    >
                      <Image
                        src={item.image}
                        alt=''
                        fill
                        sizes='(max-width: 767px) 90vw, 36vw'
                      />
                      <span className='reel__name'>
                        <span className='sr-only'>{item.title}</span>
                        <span aria-hidden='true'>
                          <Letters text={item.title} />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
              {portfolioItems.length > SHOWN && (
                <li className='reel__end'>
                  <Link href='/work' className='btn btn--ink'>
                    More Projects
                    <ArrowRight className='arrow' />
                  </Link>
                </li>
              )}
            </ul>
          </div>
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

export default Portfolio;
