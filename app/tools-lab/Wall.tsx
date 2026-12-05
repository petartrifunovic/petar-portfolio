'use client';

import { useState } from 'react';
import { groups } from './tools';
import { Logo } from './parts';

/*
  Idea 13: every tool at once, in a grid of hairline cells, so the whole stack reads in a glance;
  a row of filters over it lifts one discipline and lets the rest fade back. Nothing is hidden,
  only dimmed.
*/

const cells = groups.flatMap((group, at) => group.tools.map((tool) => ({ tool, at })));

export default function Wall() {
  const [on, setOn] = useState(-1);

  return (
    <>
      <div className='tl-filter' role='group' aria-label='Show the tools of'>
        {[{ label: 'All' }, ...groups].map((item, index) => (
          <button
            key={item.label}
            type='button'
            className='tl-filter__btn'
            aria-pressed={on === index - 1}
            onClick={() => setOn(index - 1)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className='tl-grid'>
        {cells.map(({ tool, at }) => (
          <li key={tool.name} className='tl-grid__cell' data-dim={(on !== -1 && on !== at) || undefined}>
            <Logo tool={tool} size={30} />
            {tool.name}
          </li>
        ))}
      </ul>
    </>
  );
}
