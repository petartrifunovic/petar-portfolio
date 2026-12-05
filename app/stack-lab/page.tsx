import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import SiteHeader from '../components/site/SiteHeader';
import { Logo } from '../components/site/ToolParts';
import { disciplines, mainTools } from '../components/site/toolset';
import type { Tool } from '../components/site/toolset';
import './stack-lab.css';

/*
  A preview page, not part of the site: six ways to show the main tools, each over the same huge
  faint line, "Development & design tools". The logos stand in grey and take their own colours
  under the mouse. Not linked from anywhere. Open /stack-lab, pick one, and this folder goes.
*/

export const metadata: Metadata = {
  title: 'Tools layouts | Petar Trifunovic',
  robots: { index: false, follow: false },
};

const groupOf = (tool: Tool) =>
  disciplines.find((discipline) => discipline.tools.includes(tool))!.label;

// The four groups the main tools fall into, in order
const GROUPS = ['Front end', 'Back end', 'DevOps', 'Design'].map((label) => ({
  label,
  tools: mainTools.filter((tool) => groupOf(tool) === label),
}));

const Idea = ({
  n,
  title,
  note,
}: {
  n: string;
  title: string;
  note: string;
}) => (
  <header className='sl-idea wrap'>
    <p className='eyebrow'>Idea {n}</p>
    <p className='sl-idea__title'>{title}</p>
    <p className='sl-idea__note'>{note}</p>
  </header>
);

// The line behind every idea
const Word = () => (
  <p className='sl-word' aria-hidden='true'>
    <span>Development &amp; design tools</span>
  </p>
);

// A logo at a size, grey until its tool is pointed at
const Mark = ({ tool, size }: { tool: Tool; size: number }) => (
  <span className='sl-mark' style={{ '--size': `${size}px` } as CSSProperties}>
    <Logo tool={tool} size={size} />
  </span>
);

// 01: the two halves of the stack run past each other, one each way
const Marquee = () => (
  <div className='sl-marquee'>
    {[mainTools.slice(0, 7), mainTools.slice(7)].map((row, r) => (
      <div key={r} className={`sl-row ${r ? 'sl-row--back' : ''}`}>
        <div className='sl-row__track'>
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className='sl-row__set'
              aria-hidden={copy ? 'true' : undefined}
            >
              {row.map((tool) => (
                <li key={tool.name} className='sl-tool sl-lockup'>
                  <Mark tool={tool} size={56} />
                  <span className='sl-lockup__name'>{tool.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// 02: a specification sheet, every tool in a cell between hairlines with its group in the corner
const Sheet = () => (
  <ul className='sl-sheet'>
    {mainTools.map((tool) => (
      <li key={tool.name} className='sl-tool sl-sheet__cell'>
        <span className='sl-sheet__group'>{groupOf(tool)}</span>
        <Mark tool={tool} size={64} />
        <span className='sl-sheet__name'>{tool.name}</span>
      </li>
    ))}
  </ul>
);

// 03: by discipline, four columns of plain rows, as an index
const Columns = () => (
  <div className='sl-cols'>
    {GROUPS.map((group) => (
      <div key={group.label}>
        <p className='sl-cols__label'>
          {group.label}
          <span>{String(group.tools.length).padStart(2, '0')}</span>
        </p>
        <ul>
          {group.tools.map((tool) => (
            <li key={tool.name} className='sl-tool sl-cols__row'>
              <Mark tool={tool} size={32} />
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

// 04: scattered round the line, the daily core larger, as a constellation. [x %, y %, large]
const SKY: Record<string, [number, number, boolean?]> = {
  JavaScript: [9, 18],
  TypeScript: [30, 8, true],
  React: [52, 20, true],
  'Next.js': [74, 8, true],
  'Tailwind CSS': [92, 22],
  'Node.js': [14, 52, true],
  Express: [36, 64],
  MongoDB: [64, 62],
  Docker: [87, 54, true],
  Hetzner: [8, 88],
  Vercel: [30, 94],
  Figma: [52, 86, true],
  Photoshop: [73, 95],
  Illustrator: [92, 86],
};

const Constellation = () => (
  <ul className='sl-sky'>
    {mainTools.map((tool) => {
      const [x, y, large] = SKY[tool.name];
      return (
        <li
          key={tool.name}
          className='sl-tool sl-sky__star'
          style={{ '--x': `${x}%`, '--y': `${y}%` } as CSSProperties}
        >
          <Mark tool={tool} size={large ? 104 : 68} />
          <span className='sl-sky__name'>{tool.name}</span>
        </li>
      );
    })}
  </ul>
);

// 05: a cloud of pills, logo and name together, in the middle over the line
const Pills = () => (
  <ul className='sl-pills'>
    {mainTools.map((tool) => (
      <li key={tool.name} className='sl-tool sl-pill'>
        <Mark tool={tool} size={30} />
        {tool.name}
      </li>
    ))}
  </ul>
);

// 06: square tiles on the cream, the group above, the name below
const Tiles = () => (
  <ul className='sl-tiles'>
    {mainTools.map((tool) => (
      <li key={tool.name} className='sl-tool sl-tile'>
        <span className='sl-tile__group'>{groupOf(tool)}</span>
        <Mark tool={tool} size={60} />
        <span className='sl-tile__name'>{tool.name}</span>
      </li>
    ))}
  </ul>
);

const IDEAS = [
  {
    n: '01',
    title: 'Marquee',
    note: 'The stack in two rows that run past each other, logo beside name. A row stops under the mouse. Short, and always moving, like a band of credits.',
    body: <Marquee />,
  },
  {
    n: '02',
    title: 'Specification sheet',
    note: 'Seven across between hairlines, each cell with its group in the corner. Swiss, precise, reads like a data sheet.',
    body: <Sheet />,
  },
  {
    n: '03',
    title: 'By discipline',
    note: 'Front end, back end, DevOps and design as four columns of plain rows. The easiest for a tech lead to scan.',
    body: <Columns />,
  },
  {
    n: '04',
    title: 'Constellation',
    note: 'The logos scattered round the line, the daily core larger. The most editorial, closest to a poster.',
    body: <Constellation />,
  },
  {
    n: '05',
    title: 'Pills',
    note: 'Logo and name in a pill, gathered in the middle. The most compact: the whole stack in a few lines.',
    body: <Pills />,
  },
  {
    n: '06',
    title: 'Tiles',
    note: 'Square tiles, seven across, the group above and the name below. Like app icons on a shelf.',
    body: <Tiles />,
  },
];

export default function StackLab() {
  return (
    <>
      <SiteHeader />
      <main id='main' className='sl'>
        {IDEAS.map((idea) => (
          <section
            key={idea.n}
            className='sl-block light'
            aria-label={`Idea ${idea.n}, ${idea.title}`}
          >
            <Idea n={idea.n} title={idea.title} note={idea.note} />
            <div className='sl-stage'>
              <Word />
              {idea.body}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
