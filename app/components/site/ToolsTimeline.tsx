'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { disciplines } from './toolset';
import { Logo } from './ToolParts';

/*
  The second half of the tools (Tools.tsx): the five disciplines in big type climb as the page
  scrolls, like a timeline. The one being read is ink and the rest fade to a trace, as the paler
  line above does; a rail with a tick to each marks the way through. The card beside them holds
  the tools of the one being read.
  The stage sticks for the length of this part, and the column moves with the scroll itself, so
  it is never ahead of or behind the hand.
*/

const TOTAL = String(disciplines.length).padStart(2, '0');

export default function ToolsTimeline() {
  const ref = useRef<HTMLDivElement>(null);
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
      const pos = progress * (disciplines.length - 1);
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

  const discipline = disciplines[on];

  return (
    <div ref={ref} className='kit__time' style={{ '--n': disciplines.length } as CSSProperties}>
      <div className='kit__time-stage'>
        <div className='wrap kit__time-grid'>
          <div className='kit__window'>
            <ol ref={listRef} className='kit__list'>
              {disciplines.map((item, index) => (
                <li key={item.label} className='kit__name' aria-current={index === on || undefined}>
                  {item.label}
                </li>
              ))}
            </ol>
          </div>

          <div className='kit__card corner-lg' aria-live='polite'>
            <div key={on} className='kit__show'>
              <span className='kit__count'>
                {String(on + 1).padStart(2, '0')} / {TOTAL}
              </span>
              <p className='kit__say'>{discipline.say}</p>
              <ul className='kit__tools' aria-label={`${discipline.label} tools`}>
                {discipline.tools.map((tool) => (
                  <li key={tool.name} className='kit__chip'>
                    <Logo tool={tool} />
                    {tool.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
