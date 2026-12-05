'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

/*
  Smooth scrolling, as on the Möbius site, which runs Lenis too: a turn of the mouse wheel glides
  the page on for a moment instead of jumping it. Touch screens keep their own scrolling, and
  with reduced motion Lenis follows the wheel one to one.
  A click on a link to a place on this page glides there as well, landing where scroll-margin
  says, and puts the place in the address. A link used from the keyboard keeps the browser's
  own jump, which also moves the focus there.
  Dialogs scroll natively (their wheel is left alone), as does any box that scrolls by itself.
*/

// How much of the way the page goes in a frame, at 60 fps: measured on Möbius, about 0.06
const LERP = 0.06;
// A jump to a place on the page, in seconds
const JUMP = 1.2;

const inDialog = (node: Element) => !!node.closest('dialog, [role="dialog"]');

const SmoothScroll = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: LERP,
      autoRaf: true,
      autoToggle: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      prevent: (node) => node instanceof Element && node.matches('dialog, [role="dialog"]'),
    });

    // Before the link's own handlers, so Next's Link leaves the scrolling to Lenis; they still run
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.detail === 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || link.target === '_blank' || link.hasAttribute('download') || inDialog(link)) return;

      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
      const place = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!place) return;

      e.preventDefault();
      lenis.scrollTo(place, { duration: JUMP });
      if (location.hash !== url.hash) history.pushState(null, '', url.hash);
    };

    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
