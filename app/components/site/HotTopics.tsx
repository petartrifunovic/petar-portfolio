'use client';

import Image from 'next/image';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { MouseEvent, PointerEvent } from 'react';
import { flushSync } from 'react-dom';
import type { FullArticle } from '@/app/types/article';
import ArticleBody, { outline } from './ArticleBody';
import { ArrowUpRight, Close } from './icons';

/*
  The latest articles as Möbius sets its notes: a tall picture, the date, the title and a line.
  A click opens the article as a document over the page, with its contents to the left and the
  way out to the right, to read it without leaving the site.
*/

type HotTopicsProps = {
  articles: FullArticle[];
  /** The journal's site: each article lives under it, and relative links in a body point there */
  journalUrl: string;
};

/** Where the contents point before the first heading: the top of the document */
const TOP = 'top';

const numberOf = (index: number) => `Nº${String(index + 1).padStart(2, '0')}`;

// In UTC, so the server and the browser print the same day
const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

const formatDate = (iso?: string) => {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : '';
};

const hostOf = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

const HotTopics = ({ articles, journalUrl }: HotTopicsProps) => {
  const uid = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const pressedOnGround = useRef(false);
  const [active, setActive] = useState(0);
  const [current, setCurrent] = useState(TOP);

  const article = articles[active];
  const contents = useMemo(() => outline(article?.body ?? null), [article]);
  const titleId = `${uid}-title`;
  const date = formatDate(article?.publishedAt);

  const open = (index: number, opener: HTMLButtonElement) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    openerRef.current = opener;
    // The right article is in the dialog before it shows
    flushSync(() => {
      setActive(index);
      setCurrent(TOP);
    });
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  const close = () => dialogRef.current?.close();

  // Focus goes back to the folder the article was opened from
  const onClose = () => openerRef.current?.focus({ preventScroll: true });

  // A press that starts and ends on the dim ground around the document closes it; a text
  // selection dragged out of the document does not
  const isGround = (target: EventTarget) =>
    target === dialogRef.current || target === gridRef.current;

  const onPointerDown = (e: PointerEvent) => {
    pressedOnGround.current = isGround(e.target);
  };

  const onGroundClick = (e: MouseEvent) => {
    if (pressedOnGround.current && isGround(e.target)) close();
    pressedOnGround.current = false;
  };

  // The contents scroll the dialog itself, and leave the address as it is
  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const dialog = dialogRef.current;
    if (!dialog) return;

    const target = id === TOP ? null : document.getElementById(id);
    const top = target
      ? dialog.scrollTop +
        target.getBoundingClientRect().top -
        dialog.getBoundingClientRect().top -
        32
      : 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dialog.scrollTo({ top, behavior: still ? 'auto' : 'smooth' });
    target?.focus({ preventScroll: true });
  };

  // The heading being read is marked in the contents: the last one above a line near the top
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line =
        dialog.getBoundingClientRect().top + dialog.clientHeight * 0.3;
      let id = TOP;

      for (const item of contents) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top <= line)
          id = item.id;
      }
      // At the very end the last part is the one being read, however short it is
      if (
        contents.length &&
        dialog.scrollTop + dialog.clientHeight >= dialog.scrollHeight - 2
      ) {
        id = contents[contents.length - 1].id;
      }
      setCurrent(id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    dialog.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      dialog.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [contents]);

  return (
    <>
      <ul className='notes__list'>
        {articles.map((item, index) => {
          const itemDate = formatDate(item.publishedAt);
          const nameId = `${uid}-name-${index}`;
          const sumId = item.summary ? `${uid}-sum-${index}` : undefined;

          return (
            <li
              key={item.id}
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <button
                type='button'
                className='note'
                aria-haspopup='dialog'
                aria-labelledby={nameId}
                aria-describedby={sumId}
                onClick={(e) => open(index, e.currentTarget)}
              >
                {/* over the picture the cursor turns into the round arrow (CursorDot). The
                    box takes the picture's own shape, so that none of it is cut off */}
                <span
                  className='note__img corner-md'
                  data-cursor='view'
                  style={
                    item.heroImage?.width && item.heroImage.height
                      ? {
                          aspectRatio: `${item.heroImage.width} / ${item.heroImage.height}`,
                        }
                      : undefined
                  }
                >
                  {item.heroImage && (
                    <Image
                      src={item.heroImage.url}
                      alt=''
                      fill
                      sizes='(max-width: 1024px) 100vw, 30vw'
                      className='object-cover'
                    />
                  )}
                </span>
                {itemDate && (
                  <time className='note__date' dateTime={item.publishedAt}>
                    {itemDate}
                  </time>
                )}
                <span id={nameId} className='note__title'>
                  {item.title}
                </span>
                {item.summary && (
                  <span id={sumId} className='note__sum'>
                    {item.summary}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className='reader'
        aria-labelledby={titleId}
        onClose={onClose}
        onPointerDown={onPointerDown}
        onClick={onGroundClick}
      >
        {article && (
          <div ref={gridRef} className='reader__grid'>
            {/* First in order, so it holds the focus when the document opens */}
            <div className='reader__aside'>
              <button type='button' className='reader__close' onClick={close}>
                <Close />
                <span className='sr-only'>Close the article</span>
              </button>
              <span className='reader__esc' aria-hidden='true'>
                Esc
              </span>
            </div>

            {contents.length > 0 && (
              <nav className='reader__toc' aria-label='Table of contents'>
                <p className='reader__toc-label' aria-hidden='true'>
                  Table of contents
                </p>
                <ol>
                  <li>
                    <a
                      href={`#${uid}-top`}
                      aria-current={current === TOP ? 'location' : undefined}
                      onClick={(e) => goTo(e, TOP)}
                    >
                      TL;DR
                    </a>
                  </li>
                  {contents.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={
                          current === item.id ? 'location' : undefined
                        }
                        onClick={(e) => goTo(e, item.id)}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <article id={`${uid}-top`} className='reader__doc'>
              <header>
                <p className='reader__top'>
                  <span>Journal :: Hot topics</span>
                  <span className='reader__no'>{numberOf(active)}</span>
                </p>
                <p className='reader__date'>
                  {date && (
                    <>
                      :: <time dateTime={article.publishedAt}>{date}</time>
                    </>
                  )}
                  {!!article.readingMinutes && (
                    <span>
                      {date && ' · '}
                      {article.readingMinutes} min read
                    </span>
                  )}
                </p>
                <h2 id={titleId} className='reader__title'>
                  {article.title}
                </h2>
              </header>

              {article.summary && (
                <div className='reader__tldr'>
                  <p className='reader__tldr-label'>TL;DR</p>
                  <p>{article.summary}</p>
                </div>
              )}

              {article.body ? (
                <div className='reader__body'>
                  <ArticleBody body={article.body} base={journalUrl} />
                </div>
              ) : (
                <p className='reader__body'>
                  The full text could not be loaded here. It is waiting on the
                  journal.
                </p>
              )}

              <footer className='reader__foot'>
                <span>Written by {article.authorName ?? 'Petar'}</span>
                <a
                  href={`${journalUrl}/${article.slug}`}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Read it on {hostOf(journalUrl)}
                  <ArrowUpRight className='h-3.5 w-3.5' />
                  <span className='sr-only'> (opens in a new tab)</span>
                </a>
              </footer>
            </article>
          </div>
        )}
      </dialog>
    </>
  );
};

export default HotTopics;
