import type { Metadata } from 'next';
import SiteHeader from '../components/site/SiteHeader';
import HeroSea from '../components/site/HeroSea';

/*
  A preview page, not part of the site: the sea from the Corals portfolio over a whole screen,
  with the fly that the scroll brings in onto "scroll" (HeroSea), kept to look at while the hero
  goes back to the deck. Not linked from anywhere.
*/

export const metadata: Metadata = {
  title: 'Hero sea | Petar Trifunovic',
  robots: { index: false, follow: false },
};

export default function SeaLab() {
  return (
    <>
      <SiteHeader />
      <main id='main'>
        <section className='hero--full dark relative h-svh' data-tone='paper'>
          <HeroSea layout='full' />
        </section>
        <div className='h-[150svh]' />
      </main>
    </>
  );
}
