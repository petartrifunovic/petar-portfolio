import SiteHeader from './components/site/SiteHeader';
import Hero from './components/site/Hero';
import Scramble from './components/site/Scramble';
import Offer from './components/site/Offer';
import Stats from './components/site/Stats';
import DevTools from './components/site/DevTools';
import Expertise from './components/site/Expertise';
import Work from './components/site/Work';
import Clients from './components/site/Clients';
import Journal from './components/site/Journal';
import Contact from './components/site/Contact';
import SiteFooter from './components/site/SiteFooter';
import PageEffects from './components/site/PageEffects';
import { socials } from './components/social/Social';
import { SITE_URL } from './utils/site';

// For search engines: who the site is about, with the profiles that are his and what he works with
const PERSON = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Petar Trifunovic',
      jobTitle: 'Full-Stack Developer and UI/UX Designer',
      url: SITE_URL,
      image: `${SITE_URL}/petar_trifunovic.jpg`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Belgrade',
        addressCountry: 'RS',
      },
      sameAs: [...socials.map((item) => item.href), 'https://www.fiverr.com/petar_rs'],
      knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Node.js',
        'Express',
        'MongoDB',
        'Docker',
        'Tailwind CSS',
        'Figma',
        'Adobe Photoshop',
        'Adobe Illustrator',
        'UI/UX design',
        'Graphic design',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Petar Trifunovic',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

// Light chapters (.light) lie on the plain cream ground; the yellow and black sheets slide over
// it. The works have a page of their own (/work), which the prints in the hero lead to. Under
// the hero, as on Möbius, a sentence comes together on scroll (Scramble); the areas of
// expertise come next, as they lead down to the services that follow them (Offer), and after
// the services the numbers (Stats) and the development tools (DevTools). Work and Clients share
// a stack: the black sheet climbs over the yellow one.
export default function Home() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }}
      />
      <SiteHeader />
      <main id='main'>
        <Hero />
        <Scramble />
        <Expertise />
        <Offer />
        <Stats />
        <DevTools />
        <div data-stack>
          <Work />
          <Clients />
        </div>
        <Journal />
        <Contact />
      </main>
      <SiteFooter />
      <PageEffects />
    </>
  );
}
