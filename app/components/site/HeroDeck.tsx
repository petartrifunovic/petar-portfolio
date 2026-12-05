'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { cn } from '@/app/utils/cn';
import { ArrowRight } from './icons';

/*
  A small pile in the middle of the screen, over the big PORTFOLIO: on top, square to the page,
  the knight on yellow; under it, each turned its own way so that it shows, the orange mantis,
  the nun in black and white, the raven and the cat on pink (see PILE). Pointing
  at the pile fans them out a little, and the cursor's dot (CursorDot) grows into a round black
  arrow; a click opens the page of works (/work). On a touch screen the arrow sits still in the
  top print's lower right corner.
  They rise into place from the foot of the screen, the bottom one first. Once the page is
  scrolled they fly off upwards one by one, the top one first, and they come back up the same
  way when the page is back at the top (data-flight, see .deck in globals.css).
*/

// From the top of the pile down: a print of a picture, or a plain sheet of a colour
const PILE: ({ print: string } | { sheet: 'yellow' })[] = [
  { print: '/portfolio/horse.jpg' },
  { print: '/portfolio/orange_mantis_macro_portrait.jpg' },
  { print: '/portfolio/black_and_white.jpg' },
  { print: '/portfolio/raven.jpg' },
  { print: '/portfolio/cat_pink.jpg' },
];

// Scrolled this far, the pile goes; back within this much of the top, it comes back
const GO = 48;
const BACK = 4;

// --i counts from the bottom, --p from the top: the order they come and go in
const order = (place: number) =>
  ({ '--i': PILE.length - 1 - place, '--p': place }) as CSSProperties;

const HeroDeck = ({ className }: { className?: string }) => {
  const deckRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const update = () => {
      const gone = deck.dataset.flight === 'out';
      if (!gone && window.scrollY > GO) deck.dataset.flight = 'out';
      else if (gone && window.scrollY <= BACK) deck.dataset.flight = 'in';
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <Link
      ref={deckRef}
      href='/work'
      className={cn('deck', className)}
      aria-label='See the work'
      data-cursor='view'
      data-flight='in'
    >
      {/* the bottom one first, so that each lies over the one before it */}
      {PILE.map((card, place) => ({ card, place }))
        .reverse()
        .map(({ card, place }) =>
          'print' in card ? (
            <span
              key={card.print}
              className='deck__card'
              data-place={place}
              style={order(place)}
            >
              <Image
                src={card.print}
                alt=''
                fill
                sizes='(max-width: 1023px) 66vw, 36vw'
                // the top print is the first thing seen; the ones under it can follow
                preload={place === 0}
                loading='eager'
                className='object-cover'
              />
            </span>
          ) : (
            <span
              key={card.sheet}
              className={`deck__card deck__card--${card.sheet}`}
              data-place={place}
              style={order(place)}
            />
          ),
        )}

      <span className='deck__cursor' aria-hidden='true'>
        <ArrowRight className='deck__arrow' />
      </span>
    </Link>
  );
};

export default HeroDeck;
