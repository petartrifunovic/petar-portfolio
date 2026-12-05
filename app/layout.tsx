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
