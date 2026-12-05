import Image from 'next/image';
import { Fragment } from 'react';
import { disciplines } from './toolset';
import { Logo } from './ToolParts';

/*
  The tools, said in one big sentence: what the work is built, shipped and designed with, each
  tool in ink beside its logo and the words between them paler, so whoever reads it beside the CV
  finds the stack at a glance. Under a hairline, the Atlassian and Adobe marks, large, each with
  a line on what of it is in daily use, and the rest of the tools in one plain line, so all of
  them are named. It keeps the design toolkit's anchor (#toolkit).
*/

const ALL = disciplines.flatMap((discipline) => discipline.tools);
const toolNamed = (name: string) => ALL.find((tool) => tool.name === name)!;

// {Name} is a tool, set in ink beside its logo
const SAY =
  'I build interfaces in {React}, {Next.js} and {TypeScript}, write APIs in {Node.js} and {Express} over {MongoDB}, ship them with {Docker} to {Hetzner} and {Vercel}, and design in {Figma} and {Photoshop}.';
const PARTS = SAY.split(/\{([^}]+)\}/);
const IN_SENTENCE = PARTS.filter((_, index) => index % 2 === 1);

// The marks' lines name these, so the closing line leaves them out
const IN_MARKS = ['Jira', 'GitHub', 'GitLab', 'Photoshop', 'Illustrator', 'Adobe XD'];
const REST = ALL.map((tool) => tool.name).filter(
  (name) => !IN_SENTENCE.includes(name) && !IN_MARKS.includes(name),
);

const Tools = () => (
  <section id='toolkit' className='stack light' aria-labelledby='toolkit-title'>
    <div className='wrap'>
      <p className='eyebrow'>Development tools</p>
      <h2 id='toolkit-title' data-reveal className='stack__say'>
        {PARTS.map((part, index) =>
          index % 2 === 1 ? (
            <span key={index} className='stack__tool'>
              <Logo tool={toolNamed(part)} size={64} />
              {part}
            </span>
          ) : (
            <Fragment key={index}>{part}</Fragment>
          ),
        )}
      </h2>

      <div data-reveal className='stack__foot'>
        <div className='stack__mark'>
          <span className='stack__logo'>
            <Image src='/atlassian.svg' alt='Atlassian' width={232} height={29} className='stack__word' />
          </span>
          <p>
            <b>Atlassian workflow</b>
            Jira for planning and tracking the work, alongside GitHub and GitLab.
          </p>
        </div>
        <div className='stack__mark'>
          <span className='stack__logo'>
            <Image src='/adobe.svg' alt='Adobe' width={52} height={46} className='stack__tile' />
          </span>
          <p>
            <b>Master at Adobe</b>
            Photoshop, Illustrator and XD, alongside Figma and Sketch.
          </p>
        </div>
        <div className='stack__mark'>
          <span className='stack__logo stack__also'>Also</span>
          <p>{REST.join(', ')}.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Tools;
