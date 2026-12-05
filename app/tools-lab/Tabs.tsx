'use client';

import { useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { groups, type Tool } from './tools';
import { Logo } from './parts';

/*
  Idea 02: the old development panel's tabs, on the black sheet: a pill switches between the
  development stack, the tools and the design programs; each shows as a grid of logos between
  hairlines, its last row made whole with blank cells. Arrow keys move between the tabs.
*/

const tabs: { label: string; tools: Tool[] }[] = [
  { label: 'Development', tools: [...groups[0].tools, ...groups[1].tools] },
  { label: 'Tools', tools: [...groups[2].tools, ...groups[3].tools] },
  { label: 'Design', tools: groups[4].tools },
];

const COLS = 4;

export default function Tabs() {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tools = tabs[active].tools;
  const blanks = (COLS - (tools.length % COLS)) % COLS;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className='tl-tabs__panel'>
      <div role='tablist' aria-label='Tools' onKeyDown={onKeyDown} className='tl-tabs__list'>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type='button'
            role='tab'
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className='tl-tabs__tab'
          >
            {tab.label}
            <span className='tl-tabs__count'>{tab.tools.length}</span>
          </button>
        ))}
      </div>

      <div role='tabpanel' id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <ul key={active} className='tl-tabs__grid'>
          {tools.map((tool, index) => (
            <li key={tool.name} className='tl-tabs__cell' style={{ '--i': index } as CSSProperties}>
              <Logo tool={tool} ground='dark' size={40} />
              {tool.name}
            </li>
          ))}
          {Array.from({ length: blanks }, (_, k) => (
            <li key={`blank-${k}`} aria-hidden='true' className='tl-tabs__cell' />
          ))}
        </ul>
      </div>
    </div>
  );
}
