import type { Metadata } from 'next';
import Contact from '../components/site/Contact';
import DisciplinePage from '../components/site/DisciplinePage';
import PageEffects from '../components/site/PageEffects';
import SiteFooter from '../components/site/SiteFooter';
import SiteHeader from '../components/site/SiteHeader';
import { disciplines } from '../components/site/toolset';

const title = 'Development | Petar Trifunovic';
const description =
  'Full-stack development by Petar Trifunovic: React, Next.js and TypeScript on the front, Node.js and MongoDB behind it, shipped with Docker to Hetzner and Vercel.';
const image = '/og-image.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/development' },
  openGraph: {
    type: 'website',
    url: '/development',
    siteName: 'Petar Trifunovic',
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: 'Petar Trifunovic, development' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

// The development side of the work, for a developer's role: the stack is all of it but design
export default function DevelopmentPage() {
  return (
    <>
      <SiteHeader />
      <main id='main'>
        <DisciplinePage
          eyebrow='Development'
          title={
            <>
              Full-stack <span className='dp-title__soft'>development.</span>
            </>
          }
          lead='Web applications built end to end, from the data model and the API to the interface on top and the server it runs on.'
          services={['development', 'care']}
          tools={disciplines.filter((discipline) => discipline.label !== 'Design')}
          mark='atlassian'
          kinds={['Web app', 'Website', 'Dashboard', 'Mobile app']}
          other={{ label: 'UI/UX & graphic design', href: '/design' }}
        />
        <Contact />
      </main>
      <SiteFooter />
      <PageEffects />
    </>
  );
}
