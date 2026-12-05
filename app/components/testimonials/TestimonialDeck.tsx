'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { cn } from '@/app/utils/cn';
import { ArrowLeft, ArrowRight, mask, Stars } from '../site/icons';

type Testimonial = {
  name: string;
  position: string;
  review: string;
  /** Pastel card colour. Text on it is always ink, so keep it light. */
  tone: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Trent Hoerr',
    position: 'Founder/COO at FPFX Technologies',
    review:
      'Amazing creativity and design skills. Extremely fast and efficient. Delivered the project well in advance and provided excellent suggestions to improve our design.',
    tone: '#A9DFEC',
  },
  {
    name: 'Juan Arango',
    position: 'CEO and Founder at Magnaverse',
    review:
      'Petar is a great guy. Very professional, diligent and flexible. What he promised he delivered and within the expected timeframe.',
    tone: '#F2C4DE',
  },
  {
    name: 'Michael Ross',
    position: 'Product Manager at FintechX',
    review:
      'Outstanding work quality and communication. The project exceeded expectations and was delivered flawlessly.',
    tone: '#DDEFA3',
  },
  {
    name: 'Anna Keller',
    position: 'Marketing Director at Brandify',
    review:
      'Creative, reliable and very easy to work with. Highly recommended for any design or frontend work.',
    tone: '#FFD9B8',
  },
  {
    name: 'David Chen',
    position: 'CTO at ScaleTech',
    review:
      'Strong technical skills and attention to detail. Delivered clean and scalable solutions.',
    tone: '#BDEDD0',
  },
  {
    name: 'Sasa T.',
    position: 'Founder, Radio Periskop',
    review:
      'They understood the station before they drew anything. The mark holds up on a poster, in a feed and on a phone screen.',
    tone: '#CDD6C3',
  },
  {
    name: 'Dragana S.',
    position: 'Brand identity project',
    review:
      'The logo holds up stamped on a card and shrunk to a favicon. The guide that came with it meant we never had to guess.',
    tone: '#E8D7B9',
  },
];

/** How many cards peek out behind the front one. */
const BEHIND = 3;
/** How long the front card takes to fly out when moving forward. */
const LEAVE_MS = 450;
const SWIPE_PX = 50;

interface TestimonialDeckProps {
  /** The heading block, shown beside the deck on large screens. */
  intro: ReactNode;
}

/*
  A deck of pastel cards. A click or tap brings the next card, a drag or swipe goes either way.
  The arrow buttons are there for the keyboard and screen readers only: out of sight until one
  of them has focus (.deck-keys), and the arrow keys work while it does.
*/
export default function TestimonialDeck({ intro }: TestimonialDeckProps) {
  const count = testimonials.length;
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  const go = (direction: 1 | -1) => {
    window.clearTimeout(leaveTimer.current);

    if (direction === 1) {
      setLeaving(active);
      leaveTimer.current = window.setTimeout(() => setLeaving(null), LEAVE_MS);
    } else {
      setLeaving(null);
    }

    setActive((active + direction + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = event.clientX;
    swiped.current = false;
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;

    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;

    if (Math.abs(distance) > SWIPE_PX) {
      swiped.current = true;
      go(distance < 0 ? 1 : -1);
    }
  };

  // A mouse drag ends in a click too; it has already moved the deck.
  const onClick = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    go(1);
  };

  const cardStyle = (index: number, position: number): CSSProperties => {
    const tone = { backgroundColor: testimonials[index].tone };

    if (index === leaving) {
      return {
        ...tone,
        zIndex: count + 1,
        opacity: 0,
        transform: 'translateX(18%) rotate(4deg)',
      };
    }

    const depth = Math.min(position, BEHIND);

    return {
      ...tone,
      zIndex: count - position,
      opacity: position <= BEHIND ? 1 : 0,
      transform: `translateX(calc(var(--peek) * ${-depth})) scale(${1 - depth * 0.05})`,
    };
  };

  const current = testimonials[active];

  return (
    <div
      role='region'
      aria-roledescription='carousel'
      aria-label='Client testimonials'
      onKeyDown={onKeyDown}
      className='grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16'
    >
      <div>{intro}</div>

      <div className='relative'>
        <div
          className='grid cursor-pointer touch-pan-y select-none pl-[calc(var(--peek)*3)] [--peek:clamp(10px,1.6vw,18px)]'
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
          onClick={onClick}
        >
          {testimonials.map((testimonial, index) => {
            const position = (index - active + count) % count;
            const isFront = position === 0;
            const showContent = isFront || index === leaving;

            return (
              <article
                key={testimonial.name}
                role='group'
                aria-roledescription='slide'
                aria-label={`${index + 1} of ${count}`}
                aria-hidden={!isFront}
                inert={!isFront}
                style={cardStyle(index, position)}
                className={cn(
                  'col-start-1 row-start-1 flex min-h-104 origin-left flex-col sm:min-h-120',
                  'corner-lg p-6 text-ink sm:p-10',
                  'transition-[transform,opacity] duration-500 ease-(--ease)',
                )}
              >
                <figure
                  className={cn(
                    'flex h-full flex-col transition-opacity duration-300',
                    showContent ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  <span
                    aria-hidden='true'
                    className='block h-12 w-12 bg-ink sm:h-14 sm:w-14'
                    style={mask('/quote-left-thin.svg')}
                  />

                  <blockquote className='mt-6 text-[clamp(23px,2.5vw,38px)] leading-[1.12] tracking-[-0.035em] text-pretty sm:mt-8'>
                    <p>{testimonial.review}</p>
                  </blockquote>

                  <figcaption className='mt-auto pt-10'>
                    <Stars className='text-[15px] text-ink' />
                    <span className='mt-4 flex items-center gap-3'>
                      <span className='min-w-0'>
                        <span className='block text-lg leading-tight font-semibold'>
                          {testimonial.name}
                        </span>
                        <span className='block text-sm text-ink/70'>
                          {testimonial.position}
                        </span>
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>

        <div className='deck-keys'>
          <button
            type='button'
            onClick={() => go(-1)}
            aria-label='Previous testimonial'
            className='round border-ink text-ink hover:border-ink hover:bg-ink hover:text-paper'
          >
            <ArrowLeft className='h-5 w-5' />
          </button>
          <button
            type='button'
            onClick={() => go(1)}
            aria-label='Next testimonial'
            className='round border-ink text-ink hover:border-ink hover:bg-ink hover:text-paper'
          >
            <ArrowRight className='h-5 w-5' />
          </button>
        </div>
      </div>

      <p className='sr-only' aria-live='polite'>
        Testimonial {active + 1} of {count}: {current.name}, {current.position}
      </p>
    </div>
  );
}
