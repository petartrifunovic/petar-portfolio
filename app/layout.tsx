import type { Metadata } from 'next';
import 'lenis/dist/lenis.css';
import './globals.css';
import { SITE_URL } from './utils/site';
import CursorDot from './components/site/CursorDot';
import PageTransition from './components/site/PageTransition';
import SmoothScroll from './components/site/SmoothScroll';
import {
  fontDisplay,
  fontFamily,
  fontName,
  fontSign,
} from './components/typography/fonts/Fonts';

const siteUrl = SITE_URL;

const description =
  'Petar Trifunovic, full-stack developer and UI/UX designer in Belgrade with 15+ years of experience: React, Next.js, TypeScript and Node.js, from design to deployment.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Petar Trifunovic | Full-Stack Developer & UI/UX Designer',
  description,
  authors: [{ name: 'Petar Trifunovic' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Petar Trifunovic',
    title: 'Petar Trifunovic | Full-Stack Developer & UI/UX Designer',
    description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Petar Trifunovic, Full-Stack Developer and UI/UX Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Petar Trifunovic | Full-Stack Developer & UI/UX Designer',
    description,
    images: ['/og-image.jpg'],
  },
};

const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

// A reload always opens the page at its top: the browser does not put it back where it was
// scrolled to, nor jump to the section in the address (#contact and the like), which goes. A
// link to a section, followed, still leads there. Chrome restores by the setting the page had
// when it was left, so it is set to manual as the page goes, and back to auto once the next
// one has loaded, for the moves within the site. Run before the page is drawn.
const topScript = `try{addEventListener('pagehide',function(){history.scrollRestoration='manual'});addEventListener('load',function(){setTimeout(function(){history.scrollRestoration='auto'},0)});var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);window.scrollTo(0,0)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variables sit on <html>, where Tailwind's --font-sans and --font-display read them.
    <html
      lang='en'
      suppressHydrationWarning
      className={`${fontFamily.variable} ${fontDisplay.variable} ${fontName.variable} ${fontSign.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: topScript }} />
      </head>
      <body suppressHydrationWarning className='font-sans antialiased'>
        <a className='skip-link' href='#main'>
          Skip to content
        </a>
        {children}
        <SmoothScroll />
        <PageTransition />
        <CursorDot />
      </body>
    </html>
  );
}
