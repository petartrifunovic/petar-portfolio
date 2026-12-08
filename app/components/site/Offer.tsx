'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowRight } from './icons';
import { SERVICES } from './services';

/*
  The services, as Möbius lays out its own: on the left a column that stays on screen while the
  section goes by, with the title at the top and a way to get in touch at the foot; on the right
  one row per service, a pale letter, one sentence in big bold type and the parts of the work in
  grey pills. Each sentence comes up word by word, every word out of its own slot, once it is
  well on screen, and the pills slide in one by one as they reach it, by turns from the left
  and from the right. The rows keep the ids the rest of the site links to.
  Under the title the names of the four services, each with an upright line in the margin at its
  left that fills downward as its row is read (--fill, from 0 to 1 with the scroll; the ones read stay full), the one being
  read darker and with its letter in green, so the reader always knows where they are; a name
  leads to its row.
  On a narrow screen, where the column does not stay, each row shows its name over its sentence
  instead, and the way to get in touch is a word at the end of the line before it, a line set
  large there that lights up word by word as it is scrolled past.
*/

// The sentence of a service, each word in a slot of its own that it rises out of
const Say = ({ text }: { text: string }) => {
  const words = text.split(' ');
  return (
    <p className='offer__say' data-say>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className='offer__slot'>
            <span
              className='offer__w'
              style={{ '--i': index } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </p>
  );
};

// A row is the one being read once its top has come up past this share of the screen
const READING = 0.45;

// The line before the way in, word by word: on a narrow screen it is large and lights up as it
// crosses the screen (see the effect below)
const ASK =
  'Looking for a full-stack developer who designs as well? I’d be glad to hear about the role and the team.'.split(
    ' ',
  );

const Offer = () => {
  const ref = useRef<HTMLElement>(null);
  const askRef = useRef<HTMLParagraphElement>(null);
  const [current, setCurrent] = useState(0);

  // On a narrow screen the words of the line before the way in light up in reading order, from
  // when its top is at 80% of the screen to when its foot is at half, and go out again the same
  // way back up; on a wide screen, or with reduced motion, they are all lit
  useEffect(() => {
    const ask = askRef.current;
    if (!ask) return;
    const words = [...ask.querySelectorAll<HTMLElement>('.offer__lw')];
    const narrow = window.matchMedia('(max-width: 1023px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const light = () => {
      frame = 0;
      let lit = words.length;
      if (narrow.matches && !still.matches) {
        const screen = window.innerHeight;
        const box = ask.getBoundingClientRect();
        const done = (screen * 0.8 - box.top) / (box.height + screen * 0.3);
        lit = Math.round(Math.min(1, Math.max(0, done)) * words.length);
      }
      words.forEach((word, index) => word.classList.toggle('on', index < lit));
    };
    const relight = () => {
      if (!frame) frame = requestAnimationFrame(light);
    };
    light();
    window.addEventListener('scroll', relight, { passive: true });
    window.addEventListener('resize', relight);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', relight);
      window.removeEventListener('resize', relight);
    };
  }, []);

  // Which row is being read: the last one whose top has come up past the reading line; and how
  // much of each has gone past it, for the line under its name
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const rows = [...root.querySelectorAll<HTMLElement>('.offer__row')];
    const names = [...root.querySelectorAll<HTMLElement>('.offer__toc li')];
    let frame = 0;
    const spy = () => {
      frame = 0;
      const line = window.innerHeight * READING;
      let index = 0;
      rows.forEach((row, i) => {
        const box = row.getBoundingClientRect();
        if (box.top <= line) index = i;
        const fill = Math.min(1, Math.max(0, (line - box.top) / box.height));
        names[i]?.style.setProperty('--fill', fill.toFixed(3));
      });
      setCurrent(index);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(spy);
    };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Both come in every time they come up into the screen: once one is all the way out of
    // sight below it again, it is put back, to come in again on the way down
    const gone = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top <= 0) continue;
        entry.target.classList.remove('is-in');
        entry.target.classList.add('is-armed');
      }
    });

    // A sentence comes up once its top is a little way above the foot of the screen
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) entry.target.classList.add('is-in');
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    for (const say of root.querySelectorAll<HTMLElement>('[data-say]')) {
      say.classList.add('is-armed');
      seen.observe(say);
      gone.observe(say);
    }

    // A pill waiting below slides in once it reaches the foot of the screen; the ones that
    // arrive together, as the pills of a line do, come one after another
    const pills = new IntersectionObserver(
      (entries) => {
        let wait = 0;
        for (const entry of entries) {
          const pill = entry.target as HTMLElement;
          if (!entry.isIntersecting || !pill.classList.contains('is-armed')) continue;
          if (pill.classList.contains('is-in')) continue;
          pill.style.setProperty('--wait', `${wait * 0.09}s`);
          pill.classList.add('is-in');
          wait += 1;
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    for (const pill of root.querySelectorAll<HTMLElement>('.offer__parts li')) {
      gone.observe(pill);
      pills.observe(pill);
    }
    return () => {
      gone.disconnect();
      seen.disconnect();
      pills.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      id='services'
      className='offer light'
      aria-labelledby='services-title'
    >
      <div className='offer__side'>
        <div className='offer__head'>
          <h2 id='services-title' className='offer__label'>
            Skills
          </h2>
          <ol className='offer__toc' aria-label='The skills in this section'>
            {SERVICES.map((service, index) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  aria-current={index === current ? 'true' : undefined}
                >
                  <span className='offer__toc-mark' aria-hidden='true'>
                    {service.mark}
                  </span>
                  {service.name}
                </a>
              </li>
            ))}
          </ol>
        </div>
        <div className='offer__cta'>
          <p ref={askRef}>
            {ASK.map((word, index) => (
              <Fragment key={index}>
                <span className='offer__lw'>{word}</span>{' '}
              </Fragment>
            ))}
            <a href='#contact' className='offer__link offer__lw'>
              Contact
            </a>
          </p>
          <a href='#contact' className='offer__go'>
            <ArrowRight className='offer__arrow offer__arrow--in' />
            <span className='offer__go-text'>Contact</span>
            <ArrowRight className='offer__arrow offer__arrow--out' />
          </a>
        </div>
      </div>

      <ol className='offer__list'>
        {SERVICES.map((service) => (
          <li key={service.id} id={service.id} className='offer__row'>
            <h3 className='offer__name'>{service.name}</h3>
            <p className='offer__mark' aria-hidden='true'>
              {service.mark}
              <span> /</span>
            </p>
            <div className='offer__body'>
              <Say text={service.say} />
              <ul
                className='offer__parts'
                aria-label={`${service.name}: what it covers`}
              >
                {service.parts.map((part, index) => (
                  // by turns from the left and from the right
                  <li
                    key={part}
                    style={{ '--from': index % 2 ? 1 : -1 } as CSSProperties}
                  >
                    {part}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Offer;
