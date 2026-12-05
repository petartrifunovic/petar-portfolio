import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/site/SiteHeader';
import { ArrowRight, ArrowUpRight, mask } from '../components/site/icons';
import { areas } from './areas';
import Picker from './Picker';
import './expertise-lab.css';

/*
  A preview page, not part of the site: six ways to lay out "Areas of expertise", with the real
  copy and icons, on the site's own grounds (the cream, white cards, the green sheet, the black
  sheet). Not linked from anywhere. Open /expertise-lab, pick one, and this folder goes.
*/

export const metadata: Metadata = {
  title: 'Expertise layouts | Petar Trifunovic',
  robots: { index: false, follow: false },
};

const Idea = ({ n, title, note }: { n: string; title: string; note: string }) => (
  <header className='xl-idea wrap'>
    <p className='eyebrow'>Idea {n}</p>
    <p className='xl-idea__title'>{title}</p>
    <p className='xl-idea__note'>{note}</p>
  </header>
);

/** The section's head as it is now: eyebrow and title on the left, the lead on the right. */
const Head = ({ id, className = '' }: { id: string; className?: string }) => (
  <div
    className={`grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end ${className}`}
  >
    <div>
      <p className='eyebrow'>What I do</p>
      <h2 id={id} className='h2 mt-6'>
        Areas of <span className='text-primary'>expertise.</span>
      </h2>
    </div>
    <p className='lead max-w-md lg:justify-self-end'>
      Core skills and quick links to each one, from the database to the last pixel on
      screen.
    </p>
  </div>
);

const Icon = ({ src, className = 'h-11 w-11 bg-title' }: { src: string; className?: string }) => (
  <span aria-hidden='true' className={`block shrink-0 ${className}`} style={mask(src)} />
);

const Explore = () => (
  <span className='xl-more inline-flex items-center gap-2 self-start text-sm font-medium text-title'>
    Explore
    <ArrowRight className='h-4 w-4' />
  </span>
);

const Title = ({ lines }: { lines: string[] }) => (
  <h3 className='xl-name'>
    <span className='block'>{lines[0]}</span>
    <span className='block'>{lines[1]}</span>
  </h3>
);

export default function ExpertiseLab() {
  return (
    <>
      <SiteHeader />
      <main id='main' className='pt-(--hdr-h)'>
        {/* 01 ---------------------------------------------------------------------------- */}
        <Idea
          n='01'
          title='Index: one row per area, no cards'
          note='Like the contents page of a book. Each area is a full-width row under a hairline: number, icon, the name on one line, a sentence, and a round arrow that fills on hover. Reads fastest of all six and stays calm.'
        />
        <section className='sec light pt-0!' aria-labelledby='x1'>
          <div className='wrap'>
            <Head id='x1' className='mb-12 lg:mb-16' />
            <ol className='xl-index'>
              {areas.map((area) => (
                <li key={area.href}>
                  <Link href={area.href} className='xl-index__row'>
                    <span className='xl-index__n'>{area.n}</span>
                    <Icon src={area.icon} className='xl-index__icon bg-title' />
                    <h3 className='xl-index__title'>{area.title.join(' ')}</h3>
                    <p className='xl-index__text'>{area.description}</p>
                    <span className='xl-go'>
                      <ArrowUpRight className='h-4 w-4' />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 02 ---------------------------------------------------------------------------- */}
        <Idea
          n='02'
          title='Bento: white cards with the signature corner'
          note='The site’s own card shape (square, one big corner top right) in a bento: full-stack, the main skill, takes the tall card with its parts listed; Launch & care runs wide underneath. A hairline darkens on hover, nothing else moves.'
        />
        <section className='sec light pt-0!' aria-labelledby='x2'>
          <div className='wrap'>
            <Head id='x2' className='mb-12 lg:mb-16' />
            <div className='xl-bento'>
              {areas.map((area, index) => (
                <Link key={area.href} href={area.href} className='xl-card corner-md'>
                  <span className='flex items-start justify-between'>
                    <Icon src={area.icon} />
                    <span className='xl-card__n'>{area.n}</span>
                  </span>
                  <div className='xl-card__body'>
                    <Title lines={area.title} />
                    <p className='xl-text mt-4'>{area.description}</p>
                    {index === 0 && (
                      <span className='mt-6 flex flex-wrap gap-2'>
                        {area.parts.map((part) => (
                          <span key={part} className='chip'>
                            {part}
                          </span>
                        ))}
                      </span>
                    )}
                    <span className='mt-8 block'>
                      <Explore />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 03 ---------------------------------------------------------------------------- */}
        <Idea
          n='03'
          title='The green sheet: four columns between hairlines'
          note='The whole section on the green sheet, the same one as “How I work”, with ink type. The areas stand in four tall columns divided by thin lines, the icon large. Gives the page a strong colour beat right under the hero.'
        />
        <div className='px-(--edge)'>
          <section className='sheet-yellow rounded-(--sheet-r)' aria-labelledby='x3'>
            <div className='wrap py-[clamp(88px,11vw,180px)]'>
              <Head id='x3' className='mb-14 lg:mb-20' />
              <div className='xl-lines xl-lines--cols'>
                {areas.map((area) => (
                  <Link key={area.href} href={area.href} className='xl-cell'>
                    <span className='text-sm tabular-nums'>{area.n}</span>
                    <Icon src={area.icon} className='mt-[clamp(40px,5vw,80px)] h-14 w-14 bg-title' />
                    <div className='mt-10'>
                      <Title lines={area.title} />
                    </div>
                    <p className='xl-text mt-4'>{area.description}</p>
                    <span className='mt-auto block pt-8'>
                      <Explore />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* 04 ---------------------------------------------------------------------------- */}
        <Idea
          n='04'
          title='The black sheet: dark cards, green icons'
          note='Ink sheet, four tall cards with the signature corner, faint fills and hairlines; the icons are the only green. The most “premium” of the six, and it reads the same in both themes.'
        />
        <div className='px-(--edge)'>
          <section className='dark sheet-black rounded-(--sheet-r)' aria-labelledby='x4'>
            <div className='wrap py-[clamp(88px,11vw,180px)]'>
              <Head id='x4' className='mb-14 lg:mb-20' />
              <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-4'>
                {areas.map((area) => (
                  <Link key={area.href} href={area.href} className='xl-dark corner-md'>
                    <span className='flex items-start justify-between'>
                      <Icon src={area.icon} className='h-12 w-12 bg-primary' />
                      <span className='xl-card__n'>{area.n}</span>
                    </span>
                    <div className='mt-auto pt-20'>
                      <Title lines={area.title} />
                    </div>
                    <p className='xl-text mt-4'>{area.description}</p>
                    <span className='mt-8 block'>
                      <Explore />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* 05 ---------------------------------------------------------------------------- */}
        <Idea
          n='05'
          title='Swiss grid: two by two, big numbers'
          note='No cards: a cross of hairlines splits the space into four large fields, each with a big thin number (the wide type of the chapter words), the icon, the name on one line and its sentence. The number turns green on hover. Editorial, like a printed annual report.'
        />
        <section className='sec light pt-0!' aria-labelledby='x5'>
          <div className='wrap'>
            <Head id='x5' className='mb-12 lg:mb-16' />
            <div className='xl-lines xl-lines--grid'>
              {areas.map((area) => (
                <Link key={area.href} href={area.href} className='xl-cell xl-swiss'>
                  <span className='flex items-start justify-between gap-6'>
                    <span className='xl-swiss__n'>{area.n}</span>
                    <Icon src={area.icon} />
                  </span>
                  <div className='mt-auto pt-[clamp(56px,7vw,120px)]'>
                    <h3 className='xl-swiss__title'>{area.title.join(' ')}</h3>
                    <p className='xl-text mt-4 max-w-[46ch]'>{area.description}</p>
                    <span className='mt-6 block'>
                      <Explore />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 06 ---------------------------------------------------------------------------- */}
        <Idea
          n='06'
          title='Picker: big names on the left, one card on the right'
          note='The four names in large type; point at one and the card beside it shows its sentence, its parts and a button. Fewer words on screen at once, and the most interactive of the six. On a phone the details open under the name.'
        />
        <section className='sec light pt-0!' aria-labelledby='x6'>
          <div className='wrap'>
            <Head id='x6' className='mb-12 lg:mb-16' />
            <Picker areas={areas} />
          </div>
        </section>
      </main>
    </>
  );
}
