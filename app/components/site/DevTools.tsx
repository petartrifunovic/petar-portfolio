import Image from 'next/image';
import { mainTools } from './toolset';
import { Logo } from './ToolParts';

/*
  The main tools, for development and design. A screen-tall stage with the line huge and faint
  across its middle, and the tools running past it in two rows, one each way, logo beside name.
  The logos stand in grey and take their own colours under the mouse, and a row stops there.
  Each row holds its set twice, the second hidden from screen readers, so that it can loop.
*/

// The front of the stack in the first row, the rest in the second
const ROWS = [mainTools.slice(0, 7), mainTools.slice(7)];

const DevTools = () => (
  <section
    id='toolkit'
    className='devtools light'
    aria-labelledby='toolkit-title'
  >
    <h2 id='toolkit-title' className='sr-only'>
      Development and design tools
    </h2>
    <p className='devtools__word' aria-hidden='true'>
      <span>Development &amp; design tools</span>
    </p>
    <div className='devtools__rows'>
      {ROWS.map((row, r) => (
        <div key={r} className='devtools__row' data-back={r === 1}>
          <div className='devtools__track'>
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className='devtools__set'
                aria-hidden={copy ? 'true' : undefined}
              >
                {row.map((tool) => (
                  <li key={tool.name} className='devtools__tool'>
                    <span className='devtools__icon'>
                      <Logo tool={tool} size={56} />
                    </span>
                    {tool.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
    <p className='devtools__note'>
      What I build, ship and design with, every day.
    </p>
    {/* Across from the note, the two suites in daily use, in their own colours */}
    <div className='devtools__brands'>
      <div className='devtools__brand'>
        <span className='devtools__brand-logo'>
          <Image src='/atlassian.svg' alt='Atlassian' width={232} height={29} className='devtools__brand-word' />
        </span>
        <p>
          <b>Atlassian workflow</b>
          Jira for planning and tracking the work, alongside GitHub and GitLab.
        </p>
      </div>
      <div className='devtools__brand'>
        <span className='devtools__brand-logo'>
          <Image src='/marks/adobe.svg' alt='Adobe' width={52} height={46} className='devtools__brand-tile' />
        </span>
        <p>
          <b>Adobe Creative Cloud</b>
          Photoshop, Illustrator and XD, alongside Figma and Sketch.
        </p>
      </div>
    </div>
  </section>
);

export default DevTools;
