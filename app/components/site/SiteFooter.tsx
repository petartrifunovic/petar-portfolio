import Link from 'next/link';
import { ArrowUpRight } from './icons';

const services = [
  { label: 'Development', href: '/#development' },
  { label: 'Web design', href: '/#web-design' },
  { label: 'Graphic design', href: '/#graphic-design' },
  { label: 'Launch & care', href: '/#care' },
  { label: 'Toolkit', href: '/#toolkit' },
];

const site = [
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Work', href: '/#portfolio' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Journal', href: '/#journal' },
  { label: 'Contact', href: '#contact' },
];

const elsewhere = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/petar-trifunovic-09b83279/',
  },
  { label: 'Instagram', href: 'https://www.instagram.com/sir_petar/' },
  { label: 'Facebook', href: 'https://www.facebook.com/petar.trifunovic.9' },
];

const columnTitle =
  'text-xs font-semibold tracking-[0.16em] uppercase text-muted';
const columnLink =
  'inline-flex items-center gap-1.5 text-[17px] underline-offset-4 decoration-1 hover:underline';

// The page ends on a yellow sheet: who, where to go next, and the name set as wide as the page.
const SiteFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      data-tone='ink'
      className='sheet-yellow mt-[clamp(40px,6vw,96px)] rounded-t-(--sheet-r)'
    >
      <div className='wrap pt-[clamp(64px,8vw,120px)] pb-8'>
        <div className='grid gap-12 md:grid-cols-3 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.55fr))]'>
          <div className='md:col-span-3 lg:col-span-1'>
            <p className={columnTitle}>Petar Trifunovic</p>
            <p className='mt-5 max-w-sm text-[clamp(21px,1.8vw,25px)] leading-snug font-medium tracking-[-0.02em]'>
              Full-stack developer and UI/UX designer. Fifteen years of building
              for the web, from small sites to full production systems.
            </p>
            <a
              href='/petar-trifunovic-cv.pdf'
              download='Petar Trifunovic - CV.pdf'
              className='btn btn--ink mt-8'
            >
              Download CV
            </a>
          </div>

          <nav aria-label='Skills'>
            <p className={columnTitle}>Skills</p>
            <ul className='mt-5 flex flex-col gap-2.5'>
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={columnLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label='Site'>
            <p className={columnTitle}>Site</p>
            <ul className='mt-5 flex flex-col gap-2.5'>
              {site.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={columnLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={columnTitle}>Elsewhere</p>
            <ul className='mt-5 flex flex-col gap-2.5'>
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={columnLink}
                  >
                    {item.label}
                    <ArrowUpRight className='h-3.5 w-3.5' />
                    <span className='sr-only'>(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className='wordmark mt-[clamp(64px,9vw,140px)]' aria-hidden='true'>
          <span>petar trifunovic</span>
        </p>

        <div className='mt-8 flex flex-col gap-4 border-t border-(--line) pt-6 text-sm sm:flex-row sm:items-center sm:justify-between'>
          <p>&copy; {year} Petar Trifunovic</p>
          <p>
            Founder of{' '}
            <a
              href='https://corals.studio/'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 underline-offset-4 hover:underline'
            >
              Corals.studio
              <ArrowUpRight className='h-3.5 w-3.5' />
              <span className='sr-only'>(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
