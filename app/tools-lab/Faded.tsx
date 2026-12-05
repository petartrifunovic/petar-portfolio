'use client';

import { useState } from 'react';
import { groups } from './tools';
import { Logo, Marks, Shot } from './parts';

/*
  Idea 06: idea 05's timeline without the scroll it took. The five disciplines stand in big type,
  the chosen one in ink and the rest fading with their distance from it; pointing at one, focusing
  it or tapping it chooses it. Beside them the { } key, and under it the chosen one's tools.
*/

const TOTAL = String(groups.length).padStart(2, '0');

export default function Faded() {
  const [on, setOn] = useState(0);
  const group = groups[on];

  return (
    <div className='wrap tl-fade'>
      <div className='tl-fade__left'>
        <p className='eyebrow'>Development tools</p>
        <ol className='tl-fade__list'>
          {groups.map((item, index) => (
            <li key={item.label}>
              <button
                type='button'
                className='tl-fade__name'
                style={{ opacity: Math.max(0.14, 1 - Math.abs(index - on) * 0.62) }}
                aria-pressed={index === on}
                onClick={() => setOn(index)}
                onMouseEnter={() => setOn(index)}
                onFocus={() => setOn(index)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className='tl-fade__right'>
        <Shot className='tl-fade__shot corner-lg' sizes='(max-width: 1023px) 100vw, 56vw' />
        <div key={on} className='tl-fade__show' aria-live='polite'>
          <p className='tl-fade__head'>
            <span className='tl-fade__count'>
              {group.n} / {TOTAL}
            </span>
            {group.say}
          </p>
          <ul className='tl-tools' aria-label={`${group.label} tools`}>
            {group.tools.map((tool) => (
              <li key={tool.name} className='tl-chip'>
                <Logo tool={tool} size={22} />
                {tool.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Marks />
    </div>
  );
}
