'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

/*
  Moving from one page of the site to another, as Möbius does it: the page being left shrinks
  away and fades, then the next one comes in from close up and settles at full size (the
  motion is in globals.css, under "Moving between pages"). A click on a link to another page
  of the site is taken over here and the navigation runs inside a view transition, which goes
  on once the new page is in the document. Where the browser has no view transitions, or the
  reader has asked for less motion, links work as they always do.
*/

// Never hold the old page on screen longer than this if the next one is slow to come
const PATIENCE = 1500;

const PageTransition = () => {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  // The new page is in the document: let the transition play
  useLayoutEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (typeof document.startViewTransition !== 'function') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const link = (event.target as Element | null)?.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;
      if (
        (link.target && link.target !== '_self') ||
        link.hasAttribute('download')
      )
        return;
      // a tap on a touch screen that the link keeps for itself (the hero's pile fans out on it)
      if (
        link.dataset.tap === 'stay' &&
        window.matchMedia('(hover: none)').matches
      )
        return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      // ours from here: Next's Link and the smooth scroll must not act on it as well
      event.preventDefault();
      event.stopPropagation();
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            arrived.current = resolve;
            router.push(url.pathname + url.search + url.hash);
            window.setTimeout(resolve, PATIENCE);
          }),
      );
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
};

export default PageTransition;
