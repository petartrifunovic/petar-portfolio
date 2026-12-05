'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/app/utils/cn';
import { ArrowRight, ArrowUpRight, Close } from '../site/icons';
import { portfolioItems, type PortfolioItem } from './items';

/*
  UNUSED, kept to go back to: the home page's grid of the work as it was until 2026-12-05, when
  the reel in Portfolio.tsx took its place. Work.tsx then set the title above it, with the arrow:

    <div className='wrap sec'>
      <div className='flex justify-between gap-6 [align-items:last_baseline]'>
        <h2 id='work-title' className='h2 text-[clamp(56px,9.4vw,168px)] leading-[0.9] tracking-[-0.03em] uppercase'>
          <span className='block font-normal' data-px='-120'>Selected</span>{' '}
          <span className='ml-[0.6em] block font-bold' data-px='240'>Work</span>
        </h2>
        <span aria-hidden='true' className='hidden h-[clamp(44px,8vw,136px)] w-[clamp(44px,8vw,136px)] shrink-0 translate-x-[20%] translate-y-[20%] bg-current sm:block' style={mask('/arrow-down-right-light.svg')} />
      </div>
      (the two-column intro, then <div className='mt-14 lg:mt-20'><Portfolio /></div>)
    </div>

  On wide screens the cards run in a 12-column rhythm: a wide and a narrow card, then three equal
  ones, and again. The first five, a wide row and a row of three, stand here; all of them are on
  the page of works (/work).
*/
const RHYTHM = ['md:col-span-7', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4'];
const INITIAL_COUNT = 5;

const PortfolioGrid = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = (item: PortfolioItem) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setSelectedItem(item);
  };

  const close = useCallback(() => {
    setSelectedItem(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!selectedItem) return;

    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [selectedItem, close]);

  const visibleItems = portfolioItems.slice(0, INITIAL_COUNT);

  return (
    <div className='flex flex-col gap-12'>
      <ul className='grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-12 md:gap-y-14'>
        {visibleItems.map((item, index) => {
          const span = RHYTHM[index % RHYTHM.length];
          const wide = span !== 'md:col-span-4';

          return (
            <li key={item.id} className={cn('group relative flex flex-col', span)}>
              <div
                className={cn(
                  'corner-md relative aspect-[4/3] overflow-hidden bg-ink md:aspect-auto',
                  wide ? 'md:h-[clamp(280px,31vw,500px)]' : 'md:h-[clamp(220px,22vw,350px)]',
                )}
              >
                <Image
                  src={item.image}
                  alt=''
                  fill
                  sizes={wide ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 33vw'}
                  className='object-cover transition-transform duration-700 ease-(--ease) group-hover:scale-[1.04]'
                />
              </div>

              <div className='mt-5 flex items-start justify-between gap-5'>
                <div className='min-w-0'>
                  <h3 className='text-[clamp(20px,1.6vw,26px)] leading-tight tracking-[-0.03em]'>
                    {/* The whole card opens the project; this button carries its name. */}
                    <button
                      type='button'
                      onClick={() => open(item)}
                      className='cursor-pointer text-left outline-none after:absolute after:-inset-2 after:content-[""] focus-visible:after:outline-2 focus-visible:after:outline-ink'
                    >
                      {item.title}
                    </button>
                  </h3>
                  <p className='mt-2 line-clamp-2 max-w-[52ch] text-[15px] leading-snug text-muted'>
                    {item.description}
                  </p>
                </div>
                <span
                  aria-hidden='true'
                  className='grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-yellow group-has-[:focus-visible]:bg-ink group-has-[:focus-visible]:text-yellow'
                >
                  <ArrowUpRight className='h-5 w-5' />
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      {portfolioItems.length > INITIAL_COUNT && (
        <div className='flex justify-center'>
          <Link href='/work' className='btn btn--ink'>
            See all {portfolioItems.length} projects
            <ArrowRight className='h-4 w-4' />
          </Link>
        </div>
      )}

      {selectedItem &&
        createPortal(
          <div
            ref={dialogRef}
            role='dialog'
            aria-modal='true'
            aria-labelledby={dialogTitleId}
            className='fixed inset-0 z-999 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm'
            onClick={close}
          >
            <div className='relative w-full max-w-5xl' onClick={(e) => e.stopPropagation()}>
              <button
                ref={closeRef}
                type='button'
                onClick={close}
                aria-label='Close project'
                className='round absolute top-3 right-3 z-20 border-paper/70 bg-ink/50 text-paper backdrop-blur hover:border-paper hover:bg-paper hover:text-ink'
              >
                <Close className='h-5 w-5' />
              </button>
              <div className='corner-lg max-h-[90vh] overflow-y-auto bg-background text-title'>
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  width={1200}
                  height={900}
                  className='h-auto w-full'
                />
                <div className='flex flex-col gap-2 p-6 sm:p-8'>
                  <h3
                    id={dialogTitleId}
                    className='text-[clamp(22px,2vw,30px)] leading-tight tracking-[-0.03em]'
                  >
                    {selectedItem.title}
                  </h3>
                  <p className='max-w-[64ch] text-text'>{selectedItem.description}</p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default PortfolioGrid;
