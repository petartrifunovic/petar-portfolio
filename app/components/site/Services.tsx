import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, LineArrowDownLeft, mask } from './icons';
import SkillTabs from './SkillTabs';

const responsibilities = [
  'Proof of Concept',
  'Design and Architecture',
  'Product Development',
  'Product Testing',
  'Product Implementation',
  'Client Care and Support',
];

type PanelProps = {
  id: string;
  index: number;
  label: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  media: ReactNode;
};

// One service: text on the left, an ink panel with the work on the right. The panels stick under
// the header and stack as the page scrolls (see .svc).
const Panel = ({ id, index, label, title, subtitle, children, media }: PanelProps) => (
  <article
    id={id}
    aria-labelledby={`${id}-title`}
    style={{ '--i': index } as CSSProperties}
    className='svc glass corner-xl grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:p-12'
  >
    <div className='flex flex-col'>
      <p className='eyebrow'>
        {String(index + 1).padStart(2, '0')} / 03 &middot; {label}
      </p>
      <h3 id={`${id}-title`} className='h3 mt-6'>
        {title}
      </h3>
      <p className='mt-4 text-[clamp(18px,1.4vw,21px)] leading-snug font-medium tracking-[-0.015em] text-title'>
        {subtitle}
      </p>
      <div className='mt-6 flex flex-1 flex-col gap-4 text-[15.5px] leading-relaxed text-text'>
        {children}
      </div>
    </div>
    <div className='corner-lg relative min-h-72 overflow-hidden bg-ink text-paper'>
      {media}
    </div>
  </article>
);

const Services = () => (
  <section id='services' className='sec light' aria-labelledby='services-title'>
    <div className='wrap'>
      <div className='mb-12 flex items-end justify-between gap-6 lg:mb-20'>
        <h2 id='services-title' className='giant' data-px='-90'>
          What <b>I do</b>
        </h2>
        <LineArrowDownLeft
          strokeWidth={0.9}
          className='mb-[1vw] hidden h-[clamp(44px,9vw,150px)] w-[clamp(44px,9vw,150px)] shrink-0 text-title sm:block'
        />
      </div>

      <div className='grid gap-6 pb-[6vh] lg:auto-rows-fr lg:gap-10'>
        <Panel
          id='development'
          index={0}
          label='Development'
          title='Building scalable digital solutions'
          subtitle='From concept and architecture to development, testing, and delivery'
          media={
            <div className='flex h-full flex-col justify-between gap-8 p-5 sm:p-8'>
              <SkillTabs />
              <div className='flex items-center justify-between gap-4 border-t border-paper/12 pt-5'>
                <Image
                  src='/atlassian.svg'
                  alt='Atlassian'
                  width={120}
                  height={15}
                  className='h-auto w-28'
                />
                <span className='text-xs tracking-[0.14em] text-paper/60 uppercase'>
                  Tools and techniques
                </span>
              </div>
            </div>
          }
        >
          <p>
            I work across the whole stack. On the server that means data models,
            REST APIs and the authentication around them; on the front end, the
            interface those APIs feed. Recent work includes an HR platform with
            interactive org charts and Excel and PDF reporting, and a studio site
            with a custom rich-text editor backed by its own publishing API.
          </p>
          <p>
            I also own what happens after the code is written. That means
            end-to-end tests before a release, an API hardened against the usual
            abuse, and the production servers themselves: provisioning, reverse
            proxy, automated backups and the deploy that ties them together.
          </p>
          <ul className='mt-auto flex flex-wrap gap-2 pt-4' aria-label='Core responsibilities'>
            {responsibilities.map((item) => (
              <li key={item} className='chip gap-2 text-sm'>
                <Check className='h-4 w-4 text-primary' />
                {item}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          id='web-design'
          index={1}
          label='Web design'
          title='Web design, UI/UX'
          subtitle='Designing intuitive, modern, and engaging digital experiences'
          media={
            <>
              <Image
                src='/portfolio/paycanon_dashboard.jpg'
                alt='PayCanon employee dashboard'
                fill
                sizes='(max-width: 1024px) 100vw, 45vw'
                className='object-cover'
              />
              <span className='absolute bottom-4 left-4 rounded-full bg-ink/75 px-4 py-2 text-xs tracking-[0.12em] text-paper uppercase backdrop-blur'>
                PayCanon dashboard
              </span>
            </>
          }
        >
          <p>
            I focus on creating visually refined and user-centered digital
            experiences that combine aesthetics, usability, and functionality. My
            goal is to design interfaces that are intuitive, accessible, and easy
            to navigate while helping users interact with content in a clear and
            meaningful way.
          </p>
          <p>
            Beyond visual design, I transform UI/UX concepts and wireframes into
            fully functional, responsive interfaces. By bridging design and
            development, I ensure consistency across the entire user experience
            while delivering modern, high-quality web solutions optimized for
            performance and usability.
          </p>
          <div className='mt-auto flex items-center gap-4 pt-4'>
            <span className='corner-sm grid h-14 w-14 shrink-0 place-items-center bg-white'>
              <Image src='/adobe.svg' alt='' width={34} height={34} className='h-8 w-8' />
            </span>
            <span className='text-sm leading-snug'>
              <b className='block font-semibold text-title'>Master at Adobe</b>
              Photoshop, Illustrator and XD, alongside Figma and Sketch
            </span>
          </div>
        </Panel>

        <Panel
          id='graphic-design'
          index={2}
          label='Graphic design'
          title='Creative visual communication'
          subtitle='Modern graphic design solutions for digital & print'
          media={
            <>
              <Image
                src='/portfolio/camellia.jpg'
                alt='Camellia brand identity'
                fill
                sizes='(max-width: 1024px) 100vw, 45vw'
                className='object-cover'
              />
              <span className='absolute bottom-4 left-4 rounded-full bg-ink/75 px-4 py-2 text-xs tracking-[0.12em] text-paper uppercase backdrop-blur'>
                Camellia brand identity
              </span>
            </>
          }
        >
          <p>
            I create professional and visually engaging design solutions across
            both digital and print media, focusing on clarity, creativity, and
            strong visual identity. From marketing materials and branding assets
            to web graphics and promotional content, every design is crafted to
            communicate effectively and leave a lasting impression.
          </p>
          <p>
            Beyond design execution, I work closely with clients to develop
            strategic visual communication that aligns with their goals,
            audience, and brand message. By combining aesthetics with
            functionality, I help transform ideas into impactful visual
            experiences that strengthen brand presence and improve user
            engagement.
          </p>
          <div className='mt-auto pt-4'>
            <Link href='#portfolio' className='btn btn--ink'>
              <span aria-hidden='true' className='block h-5 w-5 bg-current' style={mask('/coffee.svg')} />
              Take a tour
              <ArrowRight className='arrow' />
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  </section>
);

export default Services;
