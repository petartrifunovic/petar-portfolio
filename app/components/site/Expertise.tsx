import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, mask } from './icons';

export const topics = [
  {
    title: ['Full-stack', 'development'],
    description:
      'Building high-quality, scalable websites and web applications, from architecture and front end to back end and deployment.',
    icon: '/expertise/terminal-thin.svg',
    href: '#development',
  },
  {
    title: ['Web', 'design'],
    description:
      'Crafting intuitive, visually polished UI/UX designs that put the user first and turn ideas into seamless digital experiences.',
    icon: '/expertise/pen-nib-thin.svg',
    href: '#web-design',
  },
  {
    title: ['Graphic', 'design'],
    description:
      'Creating compelling visual identities, branding assets and graphic design for digital and print media.',
    icon: '/expertise/palette-thin.svg',
    href: '#graphic-design',
  },
  {
    title: ['Launch', '& care'],
    description:
      'Deploying and hosting what I build, then looking after it: backups, security, performance and support long after launch.',
    icon: '/expertise/server-thin.svg',
    href: '#care',
  },
];

// The four areas on a yellow sheet that stands in from the edges of the page, with ink type: the
// title and a lead, then four tall columns between hairlines (.areas), each with its number, a
// large icon, the name, a few words and "Explore", which leads to its service below. The cream
// around the sheet is a light chapter, so the silk keeps moving at its sides; over the sheet the
// header turns dark (data-tone).
const Expertise = () => (
  <div className='light px-(--edge)'>
    <section
      id='expertise'
      data-tone='ink'
      className='sheet-yellow rounded-(--sheet-r)'
      aria-labelledby='expertise-title'
    >
      <div className='wrap py-[clamp(88px,11vw,180px)]'>
        <div
          className='mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end'
        >
          <div>
            <p data-reveal className='eyebrow'>What I do</p>
            <h2 data-reveal id='expertise-title' className='h2 mt-6'>
              Areas of expertise.
            </h2>
          </div>
          <p data-reveal className='lead max-w-md lg:justify-self-end'>
            Core skills and quick links to each one, from the database to the
            last pixel on screen.
          </p>
        </div>

        <div className='areas'>
          {topics.map((topic, index) => (
            <Link
              key={topic.href}
              href={topic.href}
              className='area'
              // its column in a row, for the reveal's delay (see [data-reveal] in globals.css)
              style={{ '--col': index, '--col2': index % 2 } as CSSProperties}
            >
              <span data-reveal className='text-sm tabular-nums'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                aria-hidden='true'
                data-reveal
                className='mt-[clamp(40px,5vw,80px)] block h-14 w-14 shrink-0 bg-title'
                style={mask(topic.icon)}
              />
              <h3 data-reveal className='mt-10 text-[clamp(28px,2.4vw,38px)] leading-[1.08] font-semibold tracking-[-0.03em] text-title'>
                {/* on a phone, where the areas come one under another, on one line */}
                <span className='sm:block'>{topic.title[0]}</span>{' '}
                <span className='sm:block'>{topic.title[1]}</span>
              </h3>
              <p data-reveal className='mt-4 text-base leading-[1.6] font-medium text-title'>
                {topic.description}
              </p>
              <span data-reveal className='area__more mt-auto inline-flex items-center gap-2 self-start pt-8 text-sm font-medium text-title'>
                Explore
                <ArrowRight className='h-4 w-4' />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Expertise;
