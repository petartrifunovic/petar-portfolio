import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { cn } from '@/app/utils/cn';
import Badge from '@/app/components/badge/Badge';
import Icon from '@/app/components/icon/Icon';
import Row from '@/app/components/layout/row/Row';
import Section from '@/app/components/layout/section/Section';
import { fontDisplay } from '@/app/components/typography/fonts/Fonts';
import Heading from '@/app/components/typography/heading/Heading';
import Paragraph from '@/app/components/typography/paragraph/Paragraph';

const topics = [
  {
    title: ['Full-stack', 'development'],
    description:
      'Building high-quality, scalable websites and web applications - from architecture and front-end to back-end and deployment.',
    icon: '/development.svg',
    href: '#development',
    glow: '36 210 101',
  },
  {
    title: ['Web', 'design'],
    description:
      'Crafting intuitive, visually polished UI/UX designs that put the user first and turn ideas into seamless digital experiences.',
    icon: '/web_design.svg',
    href: '#web-design',
    glow: '205 230 106',
  },
  {
    title: ['Graphic', 'design'],
    description:
      'Creating compelling visual identities, branding assets, and graphic design solutions for digital and print media.',
    icon: '/graphic_design.svg',
    href: '#graphic-design',
    glow: '255 196 140',
  },
];

const mask = (url: string): CSSProperties => ({
  maskImage: `url(${url})`,
  WebkitMaskImage: `url(${url})`,
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
  maskSize: 'contain',
  WebkitMaskSize: 'contain',
});

const HotTopics = () => {
  return (
    <Section id='hot-topics'>
      <Row>
        <div className='mb-10 grid gap-6 lg:mb-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end'>
          <div>
            <Badge className='mb-5'>What I Do</Badge>
            <Heading
              level={2}
              className={cn(
                fontDisplay.className,
                'text-[clamp(2.5rem,5vw,4rem)] font-light leading-none tracking-[-0.04em]',
              )}
            >
              <span className='block'>Areas of</span>
              <span className='block text-primary'>expertise.</span>
            </Heading>
          </div>
          <Paragraph className='max-w-sm lg:justify-self-end lg:pb-1'>
            Core skills and quick links to each section, from the database to
            the last pixel on screen.
          </Paragraph>
        </div>

        <div className='group/topics grid grid-cols-1 items-center gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-2'>
          {topics.map((topic, index) => (
            <Fragment key={topic.href}>
              {index > 0 && (
                <span
                  aria-hidden='true'
                  className='glass grid h-9 w-9 place-items-center justify-self-center rounded-full text-primary transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/topics:rotate-90'
                >
                  <Icon name='PlusSignIcon' size={18} strokeWidth={2} />
                </span>
              )}

              <Link
                href={topic.href}
                style={{ '--glow': topic.glow } as CSSProperties}
                className={cn(
                  'glass elevate group/topic relative flex h-full min-h-72 flex-col overflow-hidden p-5 sm:p-6 lg:min-h-92',
                  'rounded-2xl rounded-tr-(--corner-lg)',
                  'transition duration-300 ease-out hover:-translate-y-1',
                  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
                )}
              >
                <span
                  aria-hidden='true'
                  className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgb(var(--glow)/0.55),transparent_62%)] opacity-70 transition-opacity duration-300 group-hover/topic:opacity-100'
                />

                <div className='relative flex items-center gap-3'>
                  <span className='grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/12'>
                    <span
                      aria-hidden='true'
                      className='block h-5 w-5 bg-primary'
                      style={mask(topic.icon)}
                    />
                  </span>
                  <span className='text-sm tabular-nums text-muted'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3
                  className={cn(
                    fontDisplay.className,
                    'relative mt-10 text-[1.75rem] font-light leading-[1.05] tracking-[-0.03em] text-title xl:text-[1.9rem]',
                  )}
                >
                  <span className='block'>{topic.title[0]}</span>
                  <span className='block'>{topic.title[1]}</span>
                </h3>

                <p className='relative mt-auto pt-8 text-sm leading-relaxed text-text'>
                  {topic.description}
                </p>

                <span className='relative mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary'>
                  Explore
                  <span
                    aria-hidden='true'
                    className='block h-4 w-4 bg-current transition-transform duration-300 group-hover/topic:translate-x-1'
                    style={mask('/arrow_long.svg')}
                  />
                </span>
              </Link>
            </Fragment>
          ))}
        </div>
      </Row>
    </Section>
  );
};

export default HotTopics;
