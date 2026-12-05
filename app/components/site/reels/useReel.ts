'use client';

import { useEffect, useRef, type RefObject } from 'react';

// Plays the scenes of a reel in turn. Each `.reel__scene` child of the root gets data-state="on"
// for its duration; the one before it keeps data-state="off", frozen and visible underneath while
// the next one comes in over it; the rest have no state and stay hidden. The CSS runs each
// scene's motion from the moment it turns on.
//
// The reel only plays while it is active, on screen
// and the tab is visible: otherwise the clock stops and every animation in it holds its frame.
// With reduced motion the first scene is shown, still, in its finished state.
//
// From the Corals site (components/redesign/home/deck/useReel.ts), with `active` added.
export const useReel = (
  ref: RefObject<HTMLElement | null>,
  durations: readonly number[],
  active = true,
) => {
  const activeRef = useRef(active);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const scenes = Array.from(
      root.querySelectorAll<HTMLElement>(':scope > .reel__scene'),
    );
    if (!scenes.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scenes[0].dataset.state = 'on';
      return () => {
        delete scenes[0].dataset.state;
      };
    }

    let current = -1;
    let remaining = 0;
    let startedAt = 0;
    let timer = 0;
    let playing = false;
    let onScreen = false;

    const show = (next: number) => {
      scenes.forEach((scene, k) => {
        if (k === current && k !== next) scene.dataset.state = 'off';
        else if (k !== next) delete scene.dataset.state;
      });
      // Start the incoming scene from nothing, even if it was the one underneath a moment ago,
      // so its motion runs again from the first frame.
      const scene = scenes[next];
      delete scene.dataset.state;
      void scene.offsetWidth;
      scene.dataset.state = 'on';
      root.dataset.scene = String(next);
      current = next;
      remaining = durations[next % durations.length] * 1000;
    };

    const schedule = () => {
      startedAt = performance.now();
      timer = window.setTimeout(() => {
        show((current + 1) % scenes.length);
        schedule();
      }, remaining);
    };

    const play = () => {
      if (playing) return;
      playing = true;
      if (current < 0) show(0);
      delete root.dataset.paused;
      schedule();
    };

    const pause = () => {
      if (!playing) return;
      playing = false;
      window.clearTimeout(timer);
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
      root.dataset.paused = '';
    };

    const sync = () =>
      activeRef.current && onScreen && !document.hidden ? play() : pause();
    syncRef.current = sync;

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          sync();
        },
        { threshold: 0.25 },
      );
      io.observe(root);
    } else {
      onScreen = true;
      sync();
    }
    document.addEventListener('visibilitychange', sync);

    return () => {
      syncRef.current = () => {};
      io?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.clearTimeout(timer);
      scenes.forEach((scene) => delete scene.dataset.state);
      delete root.dataset.paused;
      delete root.dataset.scene;
    };
  }, [ref, durations]);

  // Coming to the top of the deck, or leaving it, starts or stops the clock where it stands
  useEffect(() => {
    activeRef.current = active;
    syncRef.current();
  }, [active]);
};
