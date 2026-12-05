import type { Metadata } from 'next';
import Contact from '../components/site/Contact';
import DisciplinePage from '../components/site/DisciplinePage';
import PageEffects from '../components/site/PageEffects';
import SiteFooter from '../components/site/SiteFooter';
import SiteHeader from '../components/site/SiteHeader';
import { disciplines } from '../components/site/toolset';

const title = 'UI/UX & Graphic Design | Petar Trifunovic';
const description =
  'UI/UX and graphic design by Petar Trifunovic: interfaces, design systems and prototypes in Figma, brand identities in Photoshop and Illustrator.';
const image = '/og-image.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/design' },
  openGraph: {
    type: 'website',
    url: '/design',
    siteName: 'Petar Trifunovic',
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: 'Petar Trifunovic, design' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

// The tools a design is built with once it is drawn, from the front end's
const BUILD = ['HTML', 'CSS', 'Sass', 'Tailwind CSS', 'React'];
const front = disciplines.find((discipline) => discipline.label === 'Front end')?.tools ?? [];
const design = disciplines.find((discipline) => discipline.label === 'Design')?.tools ?? [];

// The design side of the work, for a designer's role: interfaces first, then identities
export default function DesignPage() {
  return (
    <>
      <SiteHeader />
      <main id='main'>
        <DisciplinePage
          eyebrow='Design'
          title={
            <>
              UI/UX & graphic <span className='dp-title__soft'>design.</span>
            </>
          }
          lead='Interfaces people understand at a glance, and identities that hold up as well in print as on screen, designed by someone who also builds them.'
          services={['web-design', 'graphic-design']}
          tools={[
            { label: 'Design', tools: design },
            { label: 'Build', tools: front.filter((tool) => BUILD.includes(tool.name)) },
          ]}
          mark='adobe'
          kinds={['Brand identity', 'Merchandise', 'Print', 'App icon']}
          other={{ label: 'Full-stack development', href: '/development' }}
        />
        <Contact />
      </main>
      <SiteFooter />
      <PageEffects />
    </>
  );
}
