'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { CSSProperties, Dispatch, SetStateAction } from 'react';
import { createPortal } from 'react-dom';
import { portfolioItems } from '../portfolio/items';
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from './icons';

/*
  A work opened large, in a modal dialog: the picture beside its kind, name and a few words, with
  the count and the arrows that step through the rest (the arrow keys too). Esc, the close button
  or a click on the dim ground around it closes it. Opened from the work page and from Selected
  Work on the home page; the styles are the .feed-view ones. It is set straight in the body, so
  that it takes the page's own colours and not those of the sheet it is opened from (the yellow
  one on the home page); there is nothing to show until a work has been opened.
*/

const pad = (n: number) => String(n).padStart(2, '0');

type Props = {
  // The work shown, by its place in the list. It stays set while the dialog fades out.
  index: number | null;
  setIndex: Dispatch<SetStateAction<number | null>>;
  open: boolean;
  onClose: () => void;
};

const WorkView = ({ index, setIndex, open, onClose }: Props) => {
  const viewRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const view = viewRef.current;
    if (open && view && !view.open) view.showModal();
  }, [open]);

  const step = (by: number) =>
    setIndex((i) =>
      i === null ? i : (i + by + portfolioItems.length) % portfolioItems.length,
    );

  const work = index === null ? null : portfolioItems[index];
  if (!work || index === null) return null;

  return createPortal(
    <dialog
      ref={viewRef}
      className='feed-view'
      aria-labelledby='feed-view-title'
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => {
        // A click on the dim ground around the card closes it
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <form method='dialog'>
        <button className='feed-view__close' aria-label='Close'>
          <Close className='h-5 w-5' />
        </button>
      </form>

      <div key={work.id} className='feed-view__in'>
        <div
          className='feed-view__img'
          style={{ '--ar': work.width / work.height } as CSSProperties}
        >
          <Image
            src={work.image}
            alt={work.title}
            fill
            sizes='(min-width: 900px) 760px, 100vw'
            className='object-cover'
          />
        </div>
        <div className='feed-view__text'>
          <p className='feed-view__kind'>{work.kind}</p>
          <h2 id='feed-view-title' className='feed-view__title'>
            {work.title}
          </h2>
          <p className='feed-view__about'>{work.description}</p>
          {work.site && (
            <a
              href={work.site}
              target='_blank'
              rel='noopener noreferrer'
              className='feed__site'
            >
              Visit website <ArrowUpRight className='h-4 w-4' />
            </a>
          )}
          <div className='feed-view__foot'>
            <p className='feed-view__count'>
              {pad(index + 1)} / {pad(portfolioItems.length)}
            </p>
            <div className='flex gap-2'>
              <button
                type='button'
                className='feed-view__step'
                aria-label='Previous work'
                onClick={() => step(-1)}
              >
                <ArrowLeft className='h-4 w-4' />
              </button>
              <button
                type='button'
                className='feed-view__step'
                aria-label='Next work'
                onClick={() => step(1)}
              >
                <ArrowRight className='h-4 w-4' />
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};

export default WorkView;
