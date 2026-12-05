'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { groups } from './tools';
import { Badge, Logo } from './parts';

/*
  Idea 05: the five disciplines stand in a column of big type that climbs as the page scrolls,
  like a timeline: the one being read is ink and the rest fade to a trace. A rail beside them
  marks the way through. The card on the right holds the tools of the one being read, and the
  Atlassian and Adobe marks come with the workflow and the design.
  The stage sticks for the length of the section; the column moves with the scroll itself, so
  it is never ahead of or behind the hand.
*/

export default function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);

  useEffect(() => {
    const root = ref.current;
    const list = listRef.current;
    if (!root || !list) return;
    const names = Array.from(list.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      const run = box.height - window.innerHeight;
      const progress = run > 0 ? Math.min(1, Math.max(0, -box.top / run)) : 0;
      const pos = progress * (groups.length - 1);
      root.style.setProperty('--pos', pos.toFixed(4));
      names.forEach((name, i) => {
        name.style.opacity = String(Math.max(0.09, 1 - Math.abs(i - pos) * 0.91));
      });
      setOn(Math.round(pos));
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);

  const group = groups[on];

  return (
    <section
      ref={ref}
      className='tl-time light'
      style={{ '--n': groups.length } as CSSProperties}
      aria-labelledby='tl-time-title'
    >
      <div className='tl-time__stage'>
        <div className='wrap tl-time__grid'>
          <div className='tl-time__left'>
            <p className='eyebrow'>Development tools</p>
            <h2 id='tl-time-title' className='sr-only'>
              Development tools
            </h2>
            <div className='tl-time__window'>
              <ol ref={listRef} className='tl-time__list'>
                {groups.map((item, index) => (
                  <li key={item.label} className='tl-time__name' aria-current={index === on || undefined}>
                    {item.label}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className='tl-time__card corner-lg' aria-live='polite'>
            <div key={on} className='tl-time__show'>
              <span className='tl-time__count'>
                {group.n} / {String(groups.length).padStart(2, '0')}
              </span>
              <p className='tl-time__say'>{group.say}</p>
              <ul className='tl-time__tools' aria-label={`${group.label} tools`}>
                {group.tools.map((tool) => (
                  <li key={tool.name} className='tl-chip'>
                    <Logo tool={tool} size={22} />
                    {tool.name}
                  </li>
                ))}
              </ul>
              {group.badge && (
                <div className='tl-time__badge'>
                  <Badge kind={group.badge} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
