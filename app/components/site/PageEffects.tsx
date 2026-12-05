'use client';

import { useEffect } from 'react';

// Small behaviours shared by the page: blocks lift in as they arrive, giant words drift sideways,
// and the sheets in [data-stack] stick and step back as the next one slides over them.
const PageEffects = () => {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const all = (selector: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector));
    const undo: (() => void)[] = [];

    // Reveal: blocks lift in as they come up into the screen, every time. One that drops back
    // out of sight below the screen is put back, so that it lifts in again on the way down;
    // one that goes off the top stays as it is, so that nothing comes in from the wrong side.
    if ('IntersectionObserver' in window && !reduce) {
      // in, once it is a little way up into the screen
      const show = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) en.target.classList.remove('pre');
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      // back, once all of it is below the screen (as are the ones there when the page opens)
      const hide = new IntersectionObserver((entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting && en.boundingClientRect.top > 0)
            en.target.classList.add('pre');
        }),
      );
      all('[data-reveal]').forEach((el) => {
        hide.observe(el);
        show.observe(el);
      });
      undo.push(() => {
        show.disconnect();
        hide.disconnect();
      });
    }

    // Giant words drift sideways with the scroll.
    const drifting = all('[data-px]');
    const updateDrift = () => {
      if (reduce) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const scale = vw < 700 ? 0 : Math.min(1, vw / 1440);
      drifting.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const c = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = scale
          ? `translate3d(${(c * parseFloat(el.dataset.px ?? '0') * scale).toFixed(1)}px,0,0)`
          : '';
      });
    };

    // Stacked sheets: each sticks once its foot reaches the bottom of the screen, and steps
    // back, smaller and darker, as the next one slides over it.
    const stack = all('[data-stack] > section');
    const pinStack = () => {
      const vh = window.innerHeight;
      stack.forEach((sec) => {
        sec.style.top = `${Math.min(0, vh - sec.offsetHeight)}px`;
      });
    };
    const updateStack = () => {
      if (reduce || !stack.length) return;
      const vh = window.innerHeight;
      stack.forEach((sec, k) => {
        const next = stack[k + 1];
        const cover = next
          ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh))
          : 0;
        sec.style.setProperty('--cover', cover.toFixed(3));
      });
    };
    // Service panels: one taller than the screen sticks by its foot instead of its head
    // (--fit, read by .svc in globals.css), so none of it stays hidden under the next.
    const panels = all('.svc');
    const fitPanels = () => {
      const vh = window.innerHeight;
      panels.forEach((el) => {
        el.style.setProperty('--fit', `${vh - el.offsetHeight - 24}px`);
      });
    };

    const measure = () => {
      pinStack();
      fitPanels();
      updateStack();
    };
    if (stack.length || panels.length) {
      const ro = new ResizeObserver(measure);
      [...stack, ...panels].forEach((el) => ro.observe(el));
      window.addEventListener('resize', measure);
      undo.push(() => {
        ro.disconnect();
        window.removeEventListener('resize', measure);
      });
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateDrift();
        updateStack();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    undo.push(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    });
    updateDrift();

    return () => undo.forEach((fn) => fn());
  }, []);

  return null;
};

export default PageEffects;
