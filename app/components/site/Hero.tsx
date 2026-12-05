import { socials } from '../social/Social';
import HeroDeck from './HeroDeck';

/*
  Kept clean, on the plain cream. Top left, as on Möbius, a few lines about me, the name first
  where they have their logo; they fade once the page scrolls and the name comes into the header.
  Top right the links; in the middle of the screen a small pile of prints (HeroDeck) lying over
  PORTFOLIO in heavy condensed capitals along the foot. On the right beside it, as Möbius sets its
  © and its city and time: the years at the top, level with the capitals, and the projects and the
  countries small at the foot, on the word's baseline. A click on the pile opens the page of works
  (/work).
  The name is in the h1 for readers and search engines.
*/

// X is left out here
const links = socials.filter((item) => item.name !== 'x');

const Hero = () => (
  <section id='top' className='hero light'>
    <div className='hero__grid'>
      <h1 className='sr-only'>
        Petar Trifunovic, Full-Stack Developer and UI/UX Designer
      </h1>

      <p className='hero__intro'>
        <b>Petar Trifunovic</b> - a full-stack developer and UI/UX designer
        building websites, web apps and brands that work as well as they look.
        Based in Belgrade, working worldwide, I help teams turn ideas into
        products people enjoy using.
      </p>

      <ul className='hero__links' aria-label='Elsewhere'>
        {links.map((item) => (
          <li key={item.name}>
            <a href={item.href} target='_blank' rel='noopener noreferrer'>
              {item.label}
              <span aria-hidden='true' className='hero__arrow' />
              <span className='sr-only'> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <HeroDeck className='hero__deck' />

      <div className='hero__foot'>
        <p className='hero__word' aria-hidden='true'>
          Portfolio
        </p>
        <div className='hero__facts'>
          <p className='hero__years'>
            <b>15+</b> years
            <span className='sr-only'> of building for the web</span>
          </p>
          <ul className='hero__count'>
            <li>
              <b>200+</b> projects
            </li>
            <li>
              <b>30+</b> countries
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
