import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import SiteHeader from '../components/site/SiteHeader';
import { allTools, groups } from './tools';
import { Adobe, Atlassian, Badge, Logo, Marks, Shot } from './parts';
import Faded from './Faded';
import Wall from './Wall';
import Tabs from './Tabs';
import Timeline from './Timeline';
import './tools-lab.css';

/*
  A preview page, not part of the site: thirteen ways to show the development tools, with the
  Atlassian and Adobe marks the old sections had, on the site's own grounds (the cream, the black
  sheet, the green sheet). The newest come first: 11-13, built from the site's own pieces (the
  services' grey pills, the expertise columns, a hairline grid); then the compact 06-10, each
  within one screen, with the { } key; then the first five. Not linked from anywhere. Open /tools-lab, pick one, and this
  folder goes, with public/tools-lab.
*/

export const metadata: Metadata = {
  title: 'Tools layouts | Petar Trifunovic',
  robots: { index: false, follow: false },
};

const Idea = ({ n, title, note }: { n: string; title: string; note: string }) => (
  <header className='tl-idea wrap'>
    <p className='eyebrow'>Idea {n}</p>
    <p className='tl-idea__title'>{title}</p>
    <p className='tl-idea__note'>{note}</p>
  </header>
);

// Idea 01's two lines: what the work is built with, and what it is planned, kept and shipped on
const BUILT = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'];
const SHIPPED = ['GitHub', 'Docker', 'Jira', 'Linux', 'Hetzner', 'Vercel', 'Figma'];

/** One of the lines: its words twice over, so it can slide one copy's width and start again */
const Line = ({ words, pale = false, className = '' }: { words: string[]; pale?: boolean; className?: string }) => (
  <div className={`${pale ? 'tl-line tl-line--pale' : 'tl-line'} ${className}`}>
    <div className='tl-line__track'>
      {[0, 1].map((copy) => (
        <span key={copy} className='tl-line__copy'>
          {words.map((word) => (
            <Fragment key={word}>
              {word}
              <i className='tl-line__sep'>/</i>
            </Fragment>
          ))}
        </span>
      ))}
    </div>
  </div>
);

// Idea 07's one line: the stack a job ad asks for, in the order the work goes
const ONE = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Hetzner', 'Vercel', 'Jira', 'Figma', 'Photoshop'];

// Idea 10's sentence: {Name} is a tool, set with its logo
const SAY =
  'I build interfaces with {React}, {Next.js} and {TypeScript}, write APIs in {Node.js} and {Express} over {MongoDB}, ship them in {Docker} to {Hetzner} and {Vercel}, plan the work in {Jira} and design in {Figma} and {Photoshop}.';
const sayParts = SAY.split(/\{([^}]+)\}/);
const sayNamed = sayParts.filter((_, index) => index % 2 === 1);
const sayAlso = allTools.filter((tool) => !sayNamed.includes(tool.name)).map((tool) => tool.name);
const toolNamed = (name: string) => allTools.find((tool) => tool.name === name)!;

const Title = () => (
  <h2 className='tl-title'>
    Tools of <span>the trade.</span>
  </h2>
);

export default function ToolsLab() {
  return (
    <>
      <SiteHeader />
      <main id='main' className='pt-(--hdr-h)'>
        {/* 11 ---------------------------------------------------------------------------- */}
        <Idea
          n='11'
          title='Rows of grey pills, as in Services'
          note='The same letters and grey pills the Services section uses, one row to each discipline, every tool named beside its logo. It reads as part of the site, not a new pattern, and nothing moves.'
        />
        <section className='tl-compact'>
          <div className='wrap'>
            <div className='tl-head'>
              <div>
                <p className='eyebrow'>Development tools</p>
                <Title />
              </div>
              <Marks />
            </div>
            <ol className='tl-pills'>
              {groups.map((group, index) => (
                <li key={group.label} className='tl-pills__row'>
                  <p className='tl-pills__name'>
                    <span className='tl-pills__mark' aria-hidden='true'>
                      {'ABCDE'[index]} /
                    </span>
                    {group.label}
                  </p>
                  <ul className='tl-pills__list' aria-label={`${group.label} tools`}>
                    {group.tools.map((tool) => (
                      <li key={tool.name}>
                        <Logo tool={tool} size={18} />
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 12 ---------------------------------------------------------------------------- */}
        <Idea
          n='12'
          title='Columns, as in Areas of expertise'
          note='The five disciplines in tall columns between hairlines, the way the expertise section lays out its four, with the tools listed down each and the two marks closing their columns.'
        />
        <section className='tl-compact'>
          <div className='wrap'>
            <div className='tl-head'>
              <div>
                <p className='eyebrow'>Development tools</p>
                <Title />
              </div>
              <p className='tl-head__lead'>
                The stack behind the work, from the database to the deploy and the design files.
              </p>
            </div>
            <div className='tl-areas'>
              {groups.map((group) => (
                <div key={group.label} className='tl-area'>
                  <span className='tl-area__n'>{group.n}</span>
                  <p className='tl-area__label'>{group.label}</p>
                  <ul className='tl-area__tools'>
                    {group.tools.map((tool) => (
                      <li key={tool.name}>
                        <Logo tool={tool} size={20} />
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                  {group.badge === 'atlassian' && (
                    <p className='tl-area__mark'>
                      <Image src='/atlassian.svg' alt='Atlassian' width={104} height={13} className='tl-mark__word' />
                    </p>
                  )}
                  {group.badge === 'adobe' && (
                    <p className='tl-area__mark'>
                      <Image src='/adobe.svg' alt='Adobe' width={22} height={20} className='tl-col__tile' />
                      Master at Adobe
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13 ---------------------------------------------------------------------------- */}
        <Idea
          n='13'
          title='The whole stack in a grid'
          note='All 27 tools at once in hairline cells, so the stack reads in a glance; the filters above lift one discipline and dim the rest, without hiding anything.'
        />
        <section className='tl-compact'>
          <div className='wrap'>
            <div className='tl-head'>
              <div>
                <p className='eyebrow'>Development tools</p>
                <Title />
              </div>
              <Marks />
            </div>
            <Wall />
          </div>
        </section>

        {/* 06 ---------------------------------------------------------------------------- */}
        <Idea
          n='06'
          title='The timeline, without the scroll'
          note={
            "Idea 05 in one screen: the disciplines fade by their distance from the chosen one, and pointing at one (or tapping it) shows its tools under the { } key. Nothing sticks, so the page doesn't grow. The catch: only one discipline's tools show at a time."
          }
        />
        <section className='tl-compact'>
          <Faded />
        </section>

        {/* 07 ---------------------------------------------------------------------------- */}
        <Idea
          n='07'
          title='One line in motion'
          note='Idea 01 at half the height: one line of the stack slides behind the { } key, and the foot names every other tool and both marks. A third of the old two sections.'
        />
        <section className='tl-compact'>
          <div className='wrap'>
            <p className='eyebrow'>Development tools</p>
          </div>
          <div className='tl-one__stage'>
            <div aria-hidden='true'>
              <Line words={ONE} className='tl-line--one' />
            </div>
            <Shot className='tl-one__shot corner-md' sizes='(max-width: 1023px) 60vw, 30vw' />
          </div>
          <div className='wrap'>
            <div className='tl-one__foot'>
              <p className='tl-text'>
                React, Next.js and TypeScript on the front, over HTML, CSS, Sass, Tailwind CSS and
                JavaScript; Node.js, Express, MongoDB and Mongoose behind them; Docker and Linux,
                shipped to Hetzner, Azure and Vercel with npm and Webpack; Figma and Sketch beside
                Adobe.
              </p>
              <Marks />
            </div>
          </div>
        </section>

        {/* 08 ---------------------------------------------------------------------------- */}
        <Idea
          n='08'
          title='The CV table'
          note='The picture and the title on the left; on the right the five disciplines as rows, every tool named beside its logo, the way a CV lists skills. The easiest to scan, all at once.'
        />
        <section className='tl-compact'>
          <div className='wrap tl-cv'>
            <div>
              <p className='eyebrow'>Development tools</p>
              <Title />
              <Shot className='tl-cv__shot corner-lg' sizes='(max-width: 1023px) 100vw, 40vw' />
            </div>
            <div>
              <dl className='tl-cv__table'>
                {groups.map((group) => (
                  <div key={group.label} className='tl-cv__row'>
                    <dt>
                      <span className='tl-cv__n'>{group.n}</span>
                      {group.label}
                    </dt>
                    <dd>
                      <ul className='tl-cv__tools'>
                        {group.tools.map((tool) => (
                          <li key={tool.name}>
                            <Logo tool={tool} size={18} />
                            {tool.name}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
              <Marks />
            </div>
          </div>
        </section>

        {/* 09 ---------------------------------------------------------------------------- */}
        <Idea
          n='09'
          title='A band and five columns'
          note='The key as a wide band with the title over it; under it a column to each discipline, its tools listed beneath, Atlassian closing the workflow column and Adobe the design one.'
        />
        <section className='tl-compact'>
          <div className='wrap'>
            <Shot className='tl-band corner-xl' sizes='(max-width: 1440px) 100vw, 1440px'>
              <div className='tl-band__cap'>
                <p className='eyebrow'>Development tools</p>
                <Title />
              </div>
            </Shot>
            <div className='tl-cols'>
              {groups.map((group) => (
                <div key={group.label} className='tl-col'>
                  <p className='tl-col__n'>{group.n}</p>
                  <p className='tl-col__label'>{group.label}</p>
                  <ul className='tl-col__tools'>
                    {group.tools.map((tool) => (
                      <li key={tool.name}>
                        <Logo tool={tool} size={20} />
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                  {group.badge === 'atlassian' && (
                    <p className='tl-col__mark'>
                      <Image src='/atlassian.svg' alt='Atlassian' width={104} height={13} className='tl-mark__word' />
                    </p>
                  )}
                  {group.badge === 'adobe' && (
                    <p className='tl-col__mark'>
                      <Image src='/adobe.svg' alt='Adobe' width={22} height={20} className='tl-col__tile' />
                      Master at Adobe
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10 ---------------------------------------------------------------------------- */}
        <Idea
          n='10'
          title='The sentence'
          note='The stack said the way you would say it at an interview, each tool beside its logo, then the rest in one plain line and both marks. The key stands beside it.'
        />
        <section className='tl-compact'>
          <div className='wrap tl-say'>
            <div>
              <p className='eyebrow'>Development tools</p>
              <p className='tl-say__text'>
                {sayParts.map((part, index) =>
                  index % 2 === 1 ? (
                    <span key={index} className='tl-say__tok'>
                      <Logo tool={toolNamed(part)} size={32} />
                      {part}
                    </span>
                  ) : (
                    <Fragment key={index}>{part}</Fragment>
                  ),
                )}
              </p>
              <p className='tl-say__also'>
                <b>Also</b>
                {sayAlso.join(', ')}
              </p>
              <Marks />
            </div>
            <Shot className='tl-say__shot corner-lg' sizes='(max-width: 1023px) 100vw, 32vw' />
          </div>
        </section>

        {/* 01 ---------------------------------------------------------------------------- */}
        <Idea
          n='01'
          title='Two lines of tools, as on Möbius'
          note='Measured on mobius.framer.website: two lines of 160px type (at 1440) slide past each other at 100px a second, the upper one ink and going left, the lower one a faint trace going right, with a 16:9 picture over the middle of both. Here the lines are the stack and the picture is the keyboard render; Atlassian and Adobe close the section.'
        />
        <section className='tl-rows light' aria-labelledby='tl-rows-title'>
          <div className='wrap'>
            <p className='eyebrow'>Development tools</p>
            <h2 id='tl-rows-title' className='sr-only'>
              Development tools
            </h2>
          </div>
          <div className='tl-rows__stage'>
            <div aria-hidden='true'>
              <Line words={BUILT} />
              <Line words={SHIPPED} pale />
            </div>
            <figure className='tl-rows__media'>
              <Image
                src='/portfolio_petar_trifunovic_coding.png'
                alt='A pale key marked { } in a dark keyboard, under a single light'
                fill
                sizes='(max-width: 1023px) 78vw, 62vw'
                className='object-cover'
              />
            </figure>
          </div>
          <div className='wrap'>
            <div className='tl-rows__foot'>
              <p className='tl-text'>
                From the first commit to the production server: React and Next.js on the front,
                Node.js and MongoDB behind it, shipped with Docker to Hetzner and Vercel.
              </p>
              <Atlassian />
              <Adobe />
            </div>
          </div>
        </section>

        {/* 02 ---------------------------------------------------------------------------- */}
        <Idea
          n='02'
          title='Tabs, as before'
          note='The old development panel grown into a section of its own on the black sheet: Development, Tools and Design behind one pill, each a grid of logos between hairlines. The Atlassian and Adobe marks sit under the lead.'
        />
        <section className='dark sheet-black tl-tabs' aria-labelledby='tl-tabs-title'>
          <div className='wrap tl-tabs__wrap'>
            <div>
              <p className='eyebrow'>Tools and techniques</p>
              <h2 id='tl-tabs-title' className='h2 tl-tabs__title'>
                Development <span className='text-primary'>tools.</span>
              </h2>
              <p className='tl-text tl-tabs__lead'>
                I work across the whole stack: data models, REST APIs and the authentication
                around them on the server, and the interface those APIs feed on the front end.
              </p>
              <div className='tl-tabs__badges'>
                <Atlassian />
                <Adobe />
              </div>
            </div>
            <Tabs />
          </div>
        </section>

        {/* 03 ---------------------------------------------------------------------------- */}
        <Idea
          n='03'
          title='An index by discipline'
          note='In the manner of the toolkit list on the page now: a row to a discipline, what it covers, and its tools as chips. The Atlassian mark closes the workflow row and Master at Adobe the design row. It holds the design tools too, so it could take the toolkit’s place.'
        />
        <section className='sec light' aria-labelledby='tl-index-title'>
          <div className='wrap'>
            <div className='tl-index__head'>
              <div>
                <p className='eyebrow'>Tools and techniques</p>
                <h2 id='tl-index-title' className='h2 mt-6'>
                  Tools of <span className='text-primary'>the trade.</span>
                </h2>
              </div>
              <p className='lead tl-index__lead'>
                What the work is designed, built and shipped with, discipline by discipline.
              </p>
            </div>
            <ol className='tl-index'>
              {groups.map((group) => (
                <li key={group.label} className='tl-index__row'>
                  <span className='tl-index__n'>{group.n}</span>
                  <div>
                    <h3 className='tl-index__name'>{group.label}</h3>
                    <p className='tl-index__say'>{group.say}</p>
                  </div>
                  <div className='tl-index__right'>
                    <ul className='tl-tools' aria-label={`${group.label} tools`}>
                      {group.tools.map((tool) => (
                        <li key={tool.name} className='tl-chip'>
                          <Logo tool={tool} size={22} />
                          {tool.name}
                        </li>
                      ))}
                    </ul>
                    {group.badge && <Badge kind={group.badge} />}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 ---------------------------------------------------------------------------- */}
        <Idea
          n='04'
          title='Two credentials and a wall'
          note='On the green sheet: Atlassian and Adobe as two white cards, then all 27 tools on one white panel, nine to a row, between hairlines.'
        />
        <section className='sheet-yellow sec' aria-labelledby='tl-wall-title'>
          <div className='wrap'>
            <p className='eyebrow'>Tools and techniques</p>
            <h2 id='tl-wall-title' className='h2 mt-6 max-w-5xl'>
              Industry-standard tools, used every day.
            </h2>
            <div className='tl-wall__creds'>
              <article className='tl-cred corner-lg'>
                <Image
                  src='/atlassian.svg'
                  alt='Atlassian'
                  width={232}
                  height={29}
                  className='tl-cred__word'
                />
                <h3 className='tl-cred__title'>Atlassian workflow</h3>
                <p className='tl-text'>
                  Jira for planning and tracking the work, alongside GitHub and GitLab for the
                  code.
                </p>
              </article>
              <article className='tl-cred corner-lg'>
                <Image src='/adobe.svg' alt='Adobe' width={54} height={48} className='tl-cred__tile' />
                <h3 className='tl-cred__title'>Master at Adobe</h3>
                <p className='tl-text'>Photoshop, Illustrator and XD, alongside Figma and Sketch.</p>
              </article>
            </div>
            <ul className='tl-wall corner-md' aria-label='Tools'>
              {allTools.map((tool) => (
                <li key={tool.name} className='tl-wall__cell'>
                  <Logo tool={tool} ground='light' size={40} />
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 05 ---------------------------------------------------------------------------- */}
        <Idea
          n='05'
          title='A timeline that fades'
          note='The disciplines in big type climb as the page scrolls: the one being read is ink, the rest fade to a trace, as the paler line does on Möbius. A rail marks the way through, and the card beside it shows the tools of the one being read.'
        />
        <Timeline />
        <div className='h-[30svh]' />
      </main>
    </>
  );
}
