import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '../components/site/SiteHeader';
import './art-lab.css';

/*
  A preview page, not part of the site: four ways the generative drawing "Underneath" could sit
  on it, each on one of the site's own grounds (the plain cream, a white card, the green sheet,
  the black sheet). Not linked from anywhere.
  The drawing comes in two neutral grounds: white with ink lines, multiplied into a light
  surface, and black with cream lines, screened into a dark one, so it lies flush on any of them
  in either theme. The cream print is only for the card, where it is meant to read as a print.
*/

export const metadata: Metadata = {
  title: 'Art lab | Petar Trifunovic',
  robots: { index: false, follow: false },
};

const SIZE = { width: 2000, height: 3000 };
const ALT =
  'Generative line drawing: a profile looking up, its head dissolving into sheer mesh ribbons that rise off the page';

const facts = [
  ['Medium', 'Generative line drawing, written in code'],
  ['Format', '4000 × 6000 px, 2:3'],
  ['Year', '2026'],
];

const details = [
  { src: '/art/underneath-detail-1.webp', label: 'Profile' },
  { src: '/art/underneath-detail-2.webp', label: 'Fold' },
  { src: '/art/underneath-detail-3.webp', label: 'Mesh' },
];

const Idea = ({ n, title, note }: { n: string; title: string; note: string }) => (
  <header className='art-idea wrap'>
    <p className='eyebrow'>Idea {n}</p>
    <p className='art-idea__title'>{title}</p>
    <p className='art-idea__note'>{note}</p>
  </header>
);

const Facts = () => (
  <dl className='art-facts'>
    {facts.map(([term, value]) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

// Light ground: the ink drawing; in a dark theme (or a .dark section) the cream one
const Drawing = ({ sizes, className }: { sizes: string; className?: string }) => (
  <div className={className ? `art-pair ${className}` : 'art-pair'}>
    <Image src='/art/underneath-light.webp' alt={ALT} {...SIZE} sizes={sizes} className='art-on-light' />
    <Image src='/art/underneath-dark.webp' alt='' {...SIZE} sizes={sizes} className='art-on-dark' />
  </div>
);

export default function ArtLab() {
  return (
    <>
      <SiteHeader />
      <main id='main' className='pt-(--hdr-h)'>
        {/* 01: no card at all, the drawing is part of the page */}
        <Idea
          n='01'
          title='Without a card: the drawing lies straight on the cream'
          note='No frame and no shadow. The lines sit on the page itself, beside a title and a few facts, like a plate in a book. It switches to the cream-line version in the dark theme.'
        />
        <section className='light' aria-labelledby='art-1'>
          <div className='wrap grid items-end gap-12 md:grid-cols-12'>
            <div className='md:col-span-5 md:pb-[clamp(40px,8vw,140px)]'>
              <p className='eyebrow'>Studies &middot; 01</p>
              <h2 id='art-1' className='art-title mt-8'>
                Under
                <br />
                neath
              </h2>
              <p className='lead mt-8 max-w-[40ch]'>
                A face made of what lies beneath it. Thousands of fine lines, drawn by code, rise
                out of the head as sheer, twisting mesh.
              </p>
              <div className='mt-12'>
                <Facts />
              </div>
            </div>
            <Drawing className='md:col-span-6 md:col-start-7' sizes='(max-width: 767px) 100vw, 50vw' />
          </div>
        </section>

        {/* 02: a flat white card, the drawing as a print on a mat, details beside it */}
        <Idea
          n='02'
          title='A card: the print on a white mat, with its details'
          note='The cream print sits inside a flat white card with a hairline, labelled like a work on a wall. Three crops at full size show the line work that a screen shrinks away. Suits /work as a project of its own.'
        />
        <section className='light' aria-labelledby='art-2'>
          <div className='wrap grid gap-5 lg:grid-cols-12'>
            <figure className='art-card lg:col-span-6'>
              <Image
                src='/art/underneath-cream.webp'
                alt={ALT}
                {...SIZE}
                sizes='(max-width: 1023px) 100vw, 50vw'
                className='art-card__print'
              />
              <figcaption className='art-card__label'>
                <span>
                  <b>Underneath</b>, Study 01
                </span>
                <span>Generative drawing &middot; 2026</span>
              </figcaption>
            </figure>

            <div className='flex flex-col justify-between gap-10 lg:col-span-6 lg:pl-8'>
              <div>
                <p className='eyebrow'>Selected work &middot; Art</p>
                <h2 id='art-2' className='art-title art-title--sm mt-8'>
                  Underneath
                </h2>
                <p className='lead mt-6 max-w-[40ch]'>
                  Written in code and printed at 4000 × 6000. Every line is drawn on its own; the
                  dark folds are only where the sheets of mesh turn edge-on.
                </p>
                <div className='mt-10'>
                  <Facts />
                </div>
              </div>
              <div className='grid grid-cols-3 gap-3'>
                {details.map((item, index) => (
                  <figure key={item.src} className='art-card art-card--detail'>
                    <Image
                      src={item.src}
                      alt={`Detail of the drawing: ${item.label.toLowerCase()}`}
                      width={1000}
                      height={1000}
                      sizes='(max-width: 1023px) 33vw, 14vw'
                      className='art-card__print'
                    />
                    <figcaption className='art-card__label'>
                      <span>0{index + 1}</span>
                      <span>{item.label}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03: the green sheet, as the picture for "How I work" */}
        <Idea
          n='03'
          title='The green sheet: the picture for "How I work"'
          note='The drawing is the manifesto made visible: a surface built from what works underneath it. Ink lines on the green, cut off by the foot of the sheet like the bust.'
        />
        <section
          aria-labelledby='art-3'
          data-tone='ink'
          className='sheet-yellow relative overflow-hidden rounded-(--sheet-r)'
        >
          <div className='wrap grid gap-10 pt-[clamp(88px,11vw,190px)] md:grid-cols-12'>
            <div className='md:col-span-6 md:pb-[clamp(88px,11vw,190px)]'>
              <h2 id='art-3' className='eyebrow'>
                How I work
              </h2>
              <p className='statement mt-10 max-w-[14ch]'>
                I care just as much about how something works <b>underneath</b> as about how it
                looks on the <b>surface.</b>
              </p>
            </div>
            {/* The green stays green in both themes, so the ink drawing never swaps here */}
            <Image
              src='/art/underneath-light.webp'
              alt={ALT}
              {...SIZE}
              sizes='(max-width: 767px) 100vw, 50vw'
              className='art-on-light self-end md:col-span-6'
            />
          </div>
        </section>

        {/* 04: the black sheet, the drawing as a poster in cream lines */}
        <Idea
          n='04'
          title='The black sheet: a poster in cream lines'
          note='Half the sheet is the drawing, edge to edge; the other half carries the title and the facts. The quietest and the most dramatic of the four; it could open /work or close the page before Contact.'
        />
        <section
          aria-labelledby='art-4'
          data-tone='paper'
          className='dark sheet-black relative overflow-hidden rounded-(--sheet-r)'
        >
          <div className='grid md:grid-cols-2'>
            <div className='flex flex-col justify-between gap-16 px-(--gx) py-[clamp(64px,8vw,140px)]'>
              <p className='eyebrow'>Study 01 &middot; 2026</p>
              <div>
                <h2 id='art-4' className='art-title'>
                  Under
                  <br />
                  neath
                </h2>
                <p className='lead mt-8 max-w-[38ch]'>
                  A face made of what lies beneath it, rising off the page as sheer, twisting mesh.
                </p>
              </div>
              <Facts />
            </div>
            <div className='relative aspect-2/3 md:aspect-auto md:min-h-[min(110svh,1100px)]'>
              <Image
                src='/art/underneath-dark.webp'
                alt={ALT}
                fill
                sizes='(max-width: 767px) 100vw, 50vw'
                className='art-on-dark object-cover object-top'
              />
            </div>
          </div>
        </section>

        <div className='h-[clamp(80px,10vw,160px)]' />
      </main>
    </>
  );
}
