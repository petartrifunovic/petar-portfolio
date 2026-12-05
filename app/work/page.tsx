import type { Metadata } from 'next';
import SiteHeader from '../components/site/SiteHeader';
import WorkFeed from '../components/site/WorkFeed';

const title = 'Work | Petar Trifunovic';
const description =
  'Selected work by Petar Trifunovic: web apps, dashboards, brand identities and app icons.';

// openGraph and twitter replace the layout's whole, so the picture is named again
const image = '/og-image.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work' },
  openGraph: {
    type: 'website',
    url: '/work',
    siteName: 'Petar Trifunovic',
    title,
    description,
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: 'Petar Trifunovic, selected work',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

// The works in three columns that drift on their own, as on Möbius's feed (WorkFeed); a click
// opens a work in a dialog. On a wide screen the page itself does not scroll.
export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id='main'>
        <WorkFeed />
      </main>
    </>
  );
}
