import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Founder from '../components/founder/Founder';
import { socials } from '../components/social/Social';
import Figure from '../components/site/Figure';
import { ArrowRight, Download, MenuLines, mask } from '../components/site/icons';
import './lab.css';

/*
  A preview page, not part of the site: five ways to lay out the hero, one screen each, with the
  real type, portrait and background. Open /hero-lab, pick one, and this folder goes.
*/

export const metadata: Metadata = {
  title: 'Hero layouts | Petar Trifunovic',
  robots: { index: false, follow: false },
};

const INTRO =
  'Fifteen years of building for the web, from small sites to full production systems.';

/** The header line of every variant, with the variant's letter and name in the middle. */
const Top = ({ letter, name, note }: { letter: string; name: string; note: string }) => (
  <div className='lab-top'>
    <p className='lab-top__tag'>
      I&rsquo;m human. <u>Let&rsquo;s talk</u> <ArrowRight className='h-3.5 w-3.5' />
    </p>
    <p className='lab-top__chip'>
      <b>{letter}</b>
      {name}
      <span>{note}</span>
    </p>
    <span className='lab-top__menu' aria-hidden='true'>
      <MenuLines className='h-6 w-6' />
    </span>
  </div>
);

const Photo = ({ className = '' }: { className?: string }) => (
  <figure className={`lab-photo ${className}`}>
    <Image
      src='/petar_trifunovic.jpg'
      alt=''
      fill
      unoptimized
      className='object-cover object-[50%_40%]'
    />
    <figcaption className='hero__place'>
      <span className='hero__live' aria-hidden='true' />
      Belgrade, Serbia
    </figcaption>
  </figure>
);

const Buttons = () => (
  <div className='flex flex-wrap items-center gap-x-7 gap-y-4'>
    <Link href='#' className='btn btn--ink'>
      Show portfolio <ArrowRight className='arrow' />
    </Link>
    <a href='#' className='hero__cv'>
      Download CV <Download className='h-4.5 w-4.5' />
    </a>
  </div>
);

const Stats = () => (
  <>
    <div>
      <Figure value='15+' className='stat__n' />
      <span className='stat__l'>
        Years of
        <br />
        experience
      </span>
    </div>
    <div>
      <Figure value='200+' className='stat__n' />
      <span className='stat__l'>
        Projects completed
        <br />
        in 30+ countries
      </span>
    </div>
  </>
);

const Social = () => (
  <ul className='hero__social'>
    {socials.map((item) => (
      <li key={item.name}>
        <a href={item.href} aria-label={item.label}>
          <span aria-hidden='true' className='block h-4 w-4 bg-current' style={mask(item.icon)} />
        </a>
      </li>
    ))}
  </ul>
);

/** Figures, links and companies along the bottom, as on the site now. */
const Foot = () => (
  <div className='lab-foot'>
    <Stats />
    <Social />
    <Founder align='start' layout='row' logoWidth={92} className='ml-auto' />
  </div>
);

const Role = () => (
  <>
    Full-stack developer <span className='text-primary'>&amp;</span> UI/UX designer
  </>
);

export default function HeroLab() {
  return (
    <main>
      {/* A: the name across the whole width, at the bottom */}
      <section className='lab light'>
        <div className='wrap lab__frame'>
          <Top letter='A' name='Plakat' note='ime celom širinom, na dnu' />
          <div className='lab-a__upper'>
            <div className='lab-a__words'>
              <p className='eyebrow'>
                <Role />
              </p>
              <p className='lab-a__lead'>
                I build web applications from start to finish.
              </p>
              <p className='lab-side'>{INTRO}</p>
              <Buttons />
            </div>
            <Photo className='lab-a__photo corner-lg' />
          </div>
          <p className='lab-a__name'>
            <span>
              Petar Trifunovic<i>.</i>
            </span>
          </p>
          <Foot />
        </div>
      </section>

      {/* B: the name runs over the portrait and turns light where it crosses it */}
      <section className='lab light'>
        <div className='wrap lab__frame'>
          <Top letter='B' name='Preklop' note='prezime prelazi preko fotografije' />
          <div className='lab-b__stage'>
            <div className='lab-b__words'>
              <p className='lab-b__role'>
                <Role />.
              </p>
              <p className='lab-side'>
                {INTRO} <b>I build web applications from start to finish.</b>
              </p>
              <Buttons />
            </div>
            <Photo className='lab-b__photo corner-xl' />
            <p className='lab-b__name'>
              <span>Petar</span>
              <span>Trifunovic</span>
            </p>
          </div>
          <Foot />
        </div>
      </section>

      {/* C: the portrait fills the left half, edge to edge; everything else on the right */}
      <section className='lab light lab-c'>
        <Photo className='lab-c__photo' />
        <div className='lab-c__side'>
          <Top letter='C' name='Podeljen ekran' note='foto levo, tekst desno' />
          <div className='lab-c__body'>
            <p className='eyebrow'>Belgrade, Serbia · Open for projects</p>
            <p className='lab-c__name'>
              <span>Petar</span>
              <span>
                Trifunovic<i>.</i>
              </span>
            </p>
            <p className='lab-c__role'>
              <Role />.
            </p>
            <p className='lab-side'>
              {INTRO} <b>I build web applications from start to finish.</b>
            </p>
            <Buttons />
          </div>
          <div className='lab-foot'>
            <Stats />
            <Social />
          </div>
          <Founder align='start' layout='row' logoWidth={84} className='lab-c__founder' />
        </div>
      </section>

      {/* D: one big sentence, the name and a small portrait set into it */}
      <section className='lab light'>
        <div className='wrap lab__frame'>
          <Top letter='D' name='Rečenica' note='jedna velika rečenica, fotografija u tekstu' />
          <div className='lab-d__body'>
            <p className='lab-d__line'>
              Hi, I&rsquo;m <span className='lab-d__name'>Petar Trifunovic</span>
              <span className='lab-d__face' aria-hidden='true'>
                <Image src='/petar_trifunovic.jpg' alt='' fill unoptimized className='object-cover object-[50%_38%]' />
              </span>
              <br />a full-stack developer <span className='text-primary'>&amp;</span> UI/UX
              designer who builds web apps from start to finish.
            </p>
            <div className='lab-d__row'>
              <p className='lab-side'>{INTRO}</p>
              <Buttons />
            </div>
          </div>
          <Foot />
        </div>
      </section>

      {/* E: every part on a card of its own */}
      <section className='lab light lab-e'>
        <div className='wrap lab__frame'>
          <Top letter='E' name='Bento' note='sve složeno u kartice' />
          <div className='lab-e__grid'>
            <div className='lab-e__card lab-e__hello glass corner-lg'>
              <p className='lab-e__name'>
                <span>Petar</span>
                <span>
                  Trifunovic<i>.</i>
                </span>
              </p>
              <p className='lab-e__role'>
                <Role />.
              </p>
            </div>
            <Photo className='lab-e__photo corner-lg' />
            <div className='lab-e__card lab-e__intro glass corner-md'>
              <p className='lab-side'>
                {INTRO} <b>I build web applications from start to finish.</b>
              </p>
              <Buttons />
            </div>
            <div className='lab-e__card lab-e__stats glass corner-md'>
              <Stats />
            </div>
            <div className='lab-e__card lab-e__links glass corner-md'>
              <Founder align='start' layout='stacked' logoWidth={80} />
              <Social />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
