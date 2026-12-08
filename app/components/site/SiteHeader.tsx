'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/app/utils/cn';
import Theme from '../theme/Theme';
import { ArrowRight, Close, MenuLines } from './icons';

export const NAV = [
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Skills', href: '/#services' },
  { label: 'Toolkit', href: '/#toolkit' },
  { label: 'Work', href: '/work' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Journal', href: '/#journal' },
  { label: 'Contact', href: '/#contact' },
] as const;

type Tone = 'ink' | 'paper' | null;

// Scrolled this far, the initials come in on the home page; on any other page (the work) they
// come in as it opens and stay, the way back home
const SHOW = 100;

// Fixed over the page: on the left, once the page has scrolled a little (SHOW), my initials in
// two rings that fill with ink one after the other; at the top the corner is the page's (on the
// home page the hero's lines about me stand there). On the right, where Möbius has its links, a
// line in capitals that leads to the contact form, there all the time, on a phone too (on a
// narrow one only "Let's talk" once the initials are in), and the menu button. The menu opens as a card out of its button. The header turns
// light over the black sheet and dark over the yellow ones (data-tone on a section says which).
const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<Tone>(null);
  const [named, setNamed] = useState(false);
  const home = usePathname() === '/';
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // What is under the header decides its colours.
  useEffect(() => {
    let ticking = false;
    const probe = () => {
      ticking = false;
      setNamed(!home || window.scrollY > SHOW);
      const header = headerRef.current;
      if (!header) return;
      const y = header.getBoundingClientRect().top + header.offsetHeight / 2;
      const under = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !header.contains(el));
      const host = under?.closest<HTMLElement>('[data-tone]');
      const value = host?.dataset.tone;
      setTone(value === 'ink' || value === 'paper' ? value : null);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(probe);
    };
    probe();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [home]);

  // Open: focus the first link, close on Escape or a click outside, and give focus back.
  useEffect(() => {
    if (!open) return;
    const first = popRef.current?.querySelector<HTMLElement>('a[href]');
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        popRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      )
        return;
      setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  // Keep Tab inside the open menu.
  const trapTab = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab') return;
    const items = popRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  };

  const close = () => setOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'hdr',
          tone === 'ink' && 'tone-ink',
          tone === 'paper' && 'tone-paper',
          named && 'named',
        )}
      >
        <div className='hdr__left'>
          <div className='hdr__swap'>
            <Link
              href='/#top'
              className='hdr__pt'
              aria-label={
                home
                  ? 'Petar Trifunovic, back to the top'
                  : 'Petar Trifunovic, home'
              }
              inert={!named}
            >
              {['P', 'T'].map((letter, n) => (
                // the letter, and over it the ink with the letter again, shown from the foot up
                <span
                  key={letter}
                  className='hdr__ring'
                  style={{ '--n': n } as CSSProperties}
                  aria-hidden='true'
                >
                  {letter}
                  <span className='hdr__ink'>{letter}</span>
                </span>
              ))}
            </Link>
          </div>
        </div>

        <div className='ml-auto flex items-center gap-[clamp(14px,1.6vw,24px)]'>
          <p className='hdr__tag'>
            {/* on one line; on a narrow phone the words before the link fold away once the
                initials come in (the space is a fixed one, so it holds inside the fold) */}
            <span className='hdr__line'>
              <span className='hdr__human'>I&rsquo;m human.&nbsp;</span>
              <Link href='/#contact' className='inline-flex items-center'>
                Let&rsquo;s talk
              </Link>
            </span>
          </p>
          <button
            ref={menuButtonRef}
            type='button'
            className='hdr__menu'
            aria-label='Open menu'
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(true)}
          >
            <MenuLines className='h-6 w-6' />
          </button>
        </div>
      </header>

      <div className='pop-veil' data-open={open} aria-hidden='true' />

      <div
        ref={popRef}
        id={menuId}
        className='pop'
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        onKeyDown={trapTab}
      >
        <button
          type='button'
          className='pop__close'
          aria-label='Close menu'
          onClick={() => {
            close();
            menuButtonRef.current?.focus();
          }}
        >
          <Close className='h-6 w-6' />
        </button>

        <nav
          aria-label='Main'
          className='pop__links mt-6 flex flex-col items-start'
        >
          {NAV.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
              <small>{String(index + 1).padStart(2, '0')}</small>
            </Link>
          ))}
        </nav>

        <Link href='/#contact' onClick={close} className='pop__cta mt-8'>
          Get in touch <ArrowRight className='h-5 w-5' />
        </Link>

        <div className='mt-7 flex items-center justify-between gap-4 border-t border-(--line) pt-5 text-sm'>
          <a
            href='/petar-trifunovic-cv.pdf'
            download='Petar Trifunovic - CV.pdf'
            className='underline-offset-4 hover:underline'
          >
            Download CV
          </a>
          <span className='inline-flex items-center gap-3'>
            <span className='opacity-70'>Theme</span>
            <Theme variant='secondary' />
          </span>
        </div>
      </div>
    </>
  );
};

export default SiteHeader;
