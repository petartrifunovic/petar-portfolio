import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { portfolioItems } from '../portfolio/items';
import { ArrowRight } from './icons';
import { SERVICES } from './services';
import type { Tool } from './toolset';
import { Adobe, Atlassian, Logo } from './ToolParts';

/*
  A page of its own for one side of the work (/development, /design), for whoever opens it from
  the CV: a title and a line on what it is, the two services that are this side's (as the home
  page's Services shows them: the pale letter, the sentence, the grey pills), the tools named
  beside their logos in the same grey pills, with Atlassian's or Adobe's mark, then the projects
  of this kind with a way to all of them, and the contact form. All of it from the site's own
  data: the services (services.ts), the tools (toolset.ts) and the works (portfolio/items.ts).
*/

export type DisciplinePageProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  /** The ids of the services shown, in services.ts */
  services: string[];
  /** The rows of tools: a name, and the tools beside their logos */
  tools: { label: string; tools: Tool[] }[];
  mark: 'atlassian' | 'adobe';
  /** The kinds of work shown, as portfolio/items.ts names them */
  kinds: string[];
  /** The other page, linked from the title */
  other: { label: string; href: string };
};

export default function DisciplinePage({
  eyebrow,
  title,
  lead,
  services,
  tools,
  mark,
  kinds,
  other,
}: DisciplinePageProps) {
  const shown = SERVICES.filter((service) => services.includes(service.id));
  const works = portfolioItems.filter((item) => kinds.includes(item.kind)).slice(0, 6);

  return (
    <div className='light'>
      <header className='dp-hero wrap'>
        <p className='eyebrow'>{eyebrow}</p>
        <h1 className='dp-title'>{title}</h1>
        <div className='dp-hero__foot'>
          <p className='dp-lead'>{lead}</p>
          <div className='dp-hero__links'>
            <Link href='#contact' className='btn btn--ink'>
              Contact
            </Link>
            <Link href={other.href} className='dp-link'>
              {other.label}
              <ArrowRight className='h-4 w-4' />
            </Link>
          </div>
        </div>
      </header>

      <section className='dp-sec wrap' aria-labelledby='dp-what'>
        <div className='dp-head'>
          <div>
            <p className='eyebrow'>What I do</p>
            <h2 id='dp-what' className='dp-h2'>
              Services.
            </h2>
          </div>
        </div>
        <ol className='dp-rows'>
          {shown.map((service) => (
            <li key={service.id} id={service.id} className='dp-row'>
              <p className='dp-row__mark' aria-hidden='true'>
                {service.mark}
                <span> /</span>
              </p>
              <div>
                <h3 className='dp-row__name'>{service.name}</h3>
                <p className='dp-row__say'>{service.say}</p>
                <ul className='dp-pills' aria-label={`${service.name}: what it covers`}>
                  {service.parts.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id='stack' className='dp-sec wrap' aria-labelledby='dp-stack'>
        <div className='dp-head'>
          <div>
            <p className='eyebrow'>Toolkit</p>
            <h2 id='dp-stack' className='dp-h2'>
              Tools of the trade.
            </h2>
          </div>
          {mark === 'atlassian' ? <Atlassian /> : <Adobe />}
        </div>
        <ol className='dp-tools'>
          {tools.map((row) => (
            <li key={row.label} className='dp-tools__row'>
              <p className='dp-tools__label'>{row.label}</p>
              <ul className='dp-pills' aria-label={`${row.label} tools`}>
                {row.tools.map((tool) => (
                  <li key={tool.name}>
                    <Logo tool={tool} size={18} />
                    {tool.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className='dp-sec wrap' aria-labelledby='dp-work'>
        <div className='dp-head'>
          <div>
            <p className='eyebrow'>Selected work</p>
            <h2 id='dp-work' className='dp-h2'>
              Projects.
            </h2>
          </div>
          <Link href='/work' className='dp-link'>
            All work
            <ArrowRight className='h-4 w-4' />
          </Link>
        </div>
        <ul className='dp-works'>
          {works.map((work) => (
            <li key={work.id}>
              <Link href='/work' className='dp-work'>
                <span className='dp-work__media corner-lg'>
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes='(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
                    className='object-cover'
                  />
                </span>
                <span className='dp-work__kind'>{work.kind}</span>
                <span className='dp-work__title'>{work.title}</span>
                <span className='dp-work__text'>{work.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
