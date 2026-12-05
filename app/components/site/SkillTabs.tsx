'use client';

import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import Image from 'next/image';
import { cn } from '@/app/utils/cn';

type Skill = { title: string; icon: string };

// The panel is always ink, so every logo uses its light variant.
const groups: { label: string; items: Skill[] }[] = [
  {
    label: 'Development',
    items: [
      { title: 'HTML 5', icon: '/dev-icons/html.svg' },
      { title: 'CSS 3', icon: '/dev-icons/css3.svg' },
      { title: 'SASS', icon: '/dev-icons/sass.svg' },
      { title: 'Tailwind', icon: '/dev-icons/tailwind.svg' },
      { title: 'JavaScript', icon: '/dev-icons/js.svg' },
      { title: 'TypeScript', icon: '/dev-icons/ts.svg' },
      { title: 'React', icon: '/dev-icons/react.svg' },
      { title: 'Next.js', icon: '/dev-icons/nextjs_light.svg' },
      { title: 'Node.js', icon: '/dev-icons/nodejs.svg' },
      { title: 'Express', icon: '/dev-icons/express_light.svg' },
      { title: 'MongoDB', icon: '/dev-icons/mongodb.svg' },
      { title: 'Mongoose', icon: '/dev-icons/mongoose.svg' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { title: 'GitHub', icon: '/dev-tools-icons/github_light.svg' },
      { title: 'GitLab', icon: '/dev-tools-icons/gitlab.svg' },
      { title: 'Jira', icon: '/dev-tools-icons/jira.svg' },
      { title: 'npm', icon: '/dev-tools-icons/npm.svg' },
      { title: 'Webpack', icon: '/dev-tools-icons/webpack.svg' },
      { title: 'Docker', icon: '/dev-tools-icons/docker.svg' },
      { title: 'Linux', icon: '/dev-tools-icons/linux_light.svg' },
      { title: 'Hetzner', icon: '/dev-tools-icons/hetzner.svg' },
      { title: 'Azure', icon: '/dev-tools-icons/azure.svg' },
      { title: 'Vercel', icon: '/dev-tools-icons/vercel_light.svg' },
    ],
  },
];

const SkillTabs = () => {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + groups.length) % groups.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role='tablist'
        aria-label='Skills and tools'
        onKeyDown={onKeyDown}
        className='inline-flex gap-1 rounded-full border border-paper/20 p-1'
      >
        {groups.map((group, index) => {
          const selected = index === active;
          return (
            <button
              key={group.label}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type='button'
              role='tab'
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                'h-10 cursor-pointer rounded-full px-5 text-sm font-medium transition-colors duration-300',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green',
                selected ? 'bg-green text-ink' : 'text-paper/75 hover:text-paper',
              )}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <ul
        role='tabpanel'
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className='mt-6 grid grid-cols-3 border-t border-l border-paper/12 sm:grid-cols-4'
      >
        {groups[active].items.map((item) => (
          <li
            key={item.title}
            className='flex aspect-square flex-col items-center justify-center gap-2.5 border-r border-b border-paper/12 p-2 text-center text-[13px] text-paper/80 transition-colors duration-300 hover:bg-forest'
          >
            <Image
              src={item.icon}
              alt=''
              width={36}
              height={36}
              className='h-8 w-8 object-contain sm:h-9 sm:w-9'
            />
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillTabs;
