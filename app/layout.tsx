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

// The page always opens at its top: on a reload, on the way back from another site, and when a
// phone brings back a tab it had put away, the browser does not put it back where it was
// scrolled to, nor jump to the section in the address (#contact and the like), which goes. A
// link to a section, followed, still leads there. Browsers restore by the setting the page had
// when it was put away, so it is set to manual whenever the page is hidden, frozen or left, and
// back to auto while it is in use, for the moves within the site. Run before the page is drawn.
const topScript = `try{var h=history,m=function(){h.scrollRestoration='manual'},a=function(){h.scrollRestoration='auto'};addEventListener('pagehide',m);document.addEventListener('freeze',m);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')m();else if(document.readyState==='complete')a()});addEventListener('load',function(){setTimeout(a,0)});var n=performance.getEntriesByType('navigation')[0],t=n&&n.type;if(t==='reload'||t==='back_forward'||document.wasDiscarded){if(location.hash)h.replaceState(h.state,'',location.pathname+location.search);scrollTo(0,0)}}catch(e){}`;

// The screen's height (--screen), for what fills the screen or is sized by it: the hero, the
// pinned row of work, the figures on a phone. Read from the window, as Safari on an iPhone
// sometimes works the svh unit out with the keyboard still up (when the address was typed), and
// all of that then comes out half as tall. Taken again when the width changes, or when the screen
// has grown by more than the browser's bars (the keyboard gone), but not as the bars come and go
// with the scroll, so that nothing on the page moves then. Run before the page is drawn.
const screenScript = `try{var d=document.documentElement,w=0,b=0,s=function(){var h=innerHeight;if(innerWidth!==w||h>b+150){w=innerWidth;b=h;d.style.setProperty('--screen',h+'px')}};s();addEventListener('resize',s)}catch(e){}`;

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
        <script dangerouslySetInnerHTML={{ __html: screenScript }} />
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
