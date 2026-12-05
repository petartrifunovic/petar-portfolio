'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, mask } from '../components/site/icons';
import type { Area } from './areas';

/*
  Idea 06: the four names stand in a column of big type, the one being read dark and the others
  pale; pointing at a name (or focusing or tapping it) shows its details in the card beside them.
  On a narrow screen there is no card: the details open under the name instead.
*/

const Details = ({ area }: { area: Area }) => (
  <>
    <p className='xl-pick__say'>{area.description}</p>
    <ul className='mt-6 flex flex-wrap gap-2' aria-label='Includes'>
      {area.parts.map((part) => (
        <li key={part} className='chip'>
          {part}
        </li>
      ))}
    </ul>
    <Link href={area.href} className='btn btn--ink mt-8 self-start'>
      Explore {area.title.join(' ').toLowerCase()}
      <ArrowRight className='arrow' />
    </Link>
  </>
);

export default function Picker({ areas }: { areas: Area[] }) {
  const [on, setOn] = useState(0);
  const area = areas[on];

  return (
    <div className='xl-pick'>
      <ul className='xl-pick__list'>
        {areas.map((item, index) => (
          <li key={item.href}>
            <button
              type='button'
              className='xl-pick__name'
              data-on={index === on || undefined}
              aria-expanded={index === on}
              onMouseEnter={() => setOn(index)}
              onFocus={() => setOn(index)}
              onClick={() => setOn(index)}
            >
              <span className='xl-pick__n'>{item.n}</span>
              {item.title.join(' ')}
            </button>
            {index === on && (
              <div className='xl-pick__inline'>
                <Details area={item} />
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className='xl-pick__card corner-lg' aria-live='polite'>
        <div key={area.href} className='xl-pick__show'>
          <span className='flex items-start justify-between'>
            <span aria-hidden='true' className='block h-14 w-14 bg-title' style={mask(area.icon)} />
            <span className='text-sm tabular-nums text-muted'>
              {area.n} / {String(areas.length).padStart(2, '0')}
            </span>
          </span>
          <div className='mt-auto flex flex-col pt-16'>
            <Details area={area} />
          </div>
        </div>
      </div>
    </div>
  );
}
