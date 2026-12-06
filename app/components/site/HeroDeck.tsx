'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { cn } from '@/app/utils/cn';

/*
  A small pile in the middle of the screen, over the big PORTFOLIO: on top, square to the page,
  the knight on yellow; under it, each turned its own way so that it shows, the orange mantis,
  the nun in black and white, the raven and the cat on pink (see PILE). Pointing
  at the pile fans them out a little, and the cursor's dot (CursorDot) grows into a round black
  arrow; a click opens the page of works (/work). On a touch screen the pile is not a link: a tap
  fans it out as pointing does, and a tap on it again, or anywhere else, gathers it (data-fan).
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
  const [fanned, setFanned] = useState(false);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const update = () => {
      const gone = deck.dataset.flight === 'out';
      if (!gone && window.scrollY > GO) {
        deck.dataset.flight = 'out';
        setFanned(false);
      } else if (gone && window.scrollY <= BACK) deck.dataset.flight = 'in';
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Fanned out on a touch screen: a press anywhere off the pile gathers it
  useEffect(() => {
    if (!fanned) return;
    const gather = (e: PointerEvent) => {
      if (!deckRef.current?.contains(e.target as Node)) setFanned(false);
    };
    document.addEventListener('pointerdown', gather);
    return () => document.removeEventListener('pointerdown', gather);
  }, [fanned]);

  // With a mouse the click goes through to /work; on a touch screen it fans the pile or gathers it
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia('(hover: none)').matches) return;
    e.preventDefault();
    setFanned((was) => !was);
  };

  return (
    <Link
      ref={deckRef}
      href='/work'
      className={cn('deck', className)}
      aria-label='See the work'
      data-cursor='view'
      data-flight='in'
      data-fan={fanned ? '' : undefined}
      // the page transition leaves a tap on a touch screen to onClick
      data-tap='stay'
      onClick={onClick}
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
    </Link>
  );
};

export default HeroDeck;
