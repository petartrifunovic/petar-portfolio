import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import SiteHeader from '../components/site/SiteHeader';
import Map from '../components/map/Map';
import {
  Arrow,
  ArrowUpRight,
  Download,
  LineArrowDownRight,
} from '../components/site/icons';
import LocalTime from '../components/site/LocalTime';
import './contact-lab.css';

/*
  A preview page, not part of the site: five ways to lay out the contact chapter, each with
  something other than the turning badge beside "Get in touch.", its own form and its own side
  column. The forms are drawn only and send nothing. Not linked from anywhere. Open
  /contact-lab, pick one, and this folder goes.
*/

export const metadata: Metadata = {
  title: 'Contact layouts | Petar Trifunovic',
  robots: { index: false, follow: false },
};

const LINKEDIN = 'https://www.linkedin.com/in/petar-trifunovic-09b83279/';
const FIVERR = 'https://www.fiverr.com/petar_rs?public_mode=true';
const CV = '/petar-trifunovic-cv.pdf';

const out = { target: '_blank', rel: 'noreferrer' } as const;

const Idea = ({
  n,
  title,
  note,
}: {
  n: string;
  title: string;
  note: string;
}) => (
  <header className='cl-idea wrap'>
    <p className='eyebrow'>Idea {n}</p>
    <p className='cl-idea__title'>{title}</p>
    <p className='cl-idea__note'>{note}</p>
  </header>
);

// The chapter's line, as the home page has it now
const Title = () => (
  <div>
    <p className='eyebrow'>Contact</p>
    <p className='giant cl-giant'>
      Get in
      <br />
      <b className='text-primary'>touch.</b>
    </p>
    <p className='lead cl-lead'>
      Have a question or a project in mind? Send me a message.
    </p>
  </div>
);

const Agree = () => (
  <label className='cl-agree'>
    <input type='checkbox' />
    <span>
      I agree that my information may be used to respond to my inquiry.
    </span>
  </label>
);

const Send = () => (
  <button type='button' className='cl-send'>
    Send message
    <Arrow className='cl-send__arrow' />
  </button>
);

// ---------- 01 Details ----------

const LineField = ({
  label,
  type = 'text',
  wide,
  area,
}: {
  label: string;
  type?: string;
  wide?: boolean;
  area?: boolean;
}) => (
  <label className={`cl-line ${wide ? 'cl-line--wide' : ''}`}>
    <span>{label}</span>
    {area ? <textarea rows={3} /> : <input type={type} />}
  </label>
);

const Details = () => (
  <>
    <div className='wrap cl-top'>
      <Title />
      <div className='cl-status'>
        <p className='cl-status__line'>
          <span className='cl-dot' aria-hidden='true' />
          Available for new roles
        </p>
        <p className='cl-status__sub'>
          Belgrade, Serbia &middot; <LocalTime />
        </p>
      </div>
    </div>
    <div className='wrap cl-body cl-body--details'>
      <form className='cl-lines'>
        <p className='cl-h3 cl-line--wide'>Send me a message</p>
        <LineField label='First name' />
        <LineField label='Last name' />
        <LineField label='Company (optional)' />
        <LineField label='Email' type='email' />
        <LineField label='Subject' wide />
        <LineField label='Message' wide area />
        <div className='cl-line--wide cl-end'>
          <Agree />
          <Send />
        </div>
      </form>
      <dl className='cl-dl'>
        <div>
          <dt>Based in</dt>
          <dd>Belgrade, Serbia</dd>
        </div>
        <div>
          <dt>Local time</dt>
          <dd>
            <LocalTime />
          </dd>
        </div>
        <div>
          <dt>Open to</dt>
          <dd>Full-time roles, remote or hybrid</dd>
        </div>
        <div>
          <dt>Replies</dt>
          <dd>Within one working day</dd>
        </div>
        <div>
          <dt>Elsewhere</dt>
          <dd className='cl-dl__links'>
            <a href={LINKEDIN} {...out}>
              LinkedIn <ArrowUpRight />
            </a>
            <a href={CV} download>
              CV, PDF <Download />
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </>
);

// ---------- 02 Letter ----------

const Blank = ({
  label,
  hint,
  width,
  type = 'text',
}: {
  label: string;
  hint: string;
  width: number;
  type?: string;
}) => (
  <input
    className='cl-blank'
    type={type}
    aria-label={label}
    placeholder={hint}
    style={{ '--w': `${width}ch` } as CSSProperties}
  />
);

const Letter = () => (
  <>
    <div className='wrap cl-top'>
      <Title />
      <div className='cl-person'>
        <Image
          src='/petar_trifunovic.jpg'
          alt=''
          width={72}
          height={72}
          className='cl-person__img'
        />
        <div>
          <p className='cl-person__name'>Petar Trifunovic</p>
          <p className='cl-person__sub'>Usually replies within a day</p>
        </div>
      </div>
    </div>
    <div className='wrap cl-body cl-body--letter'>
      <form className='cl-letter'>
        <p className='cl-letter__text'>
          Hi Petar, my name is{' '}
          <Blank label='Your name' hint='your name' width={11} /> and I work at{' '}
          <Blank label='Company' hint='company' width={9} />. I&rsquo;d like to
          talk about{' '}
          <Blank label='Subject' hint='a role, a project' width={15} />. You can
          reach me at{' '}
          <Blank label='Email' hint='your email' type='email' width={14} />.
        </p>
        <label className='cl-letter__more'>
          <span>Anything else?</span>
          <textarea
            rows={4}
            placeholder='A few words about the role or the project'
          />
        </label>
        <div className='cl-end'>
          <Agree />
          <Send />
        </div>
      </form>
      <div className='cl-panel dark'>
        <p className='eyebrow'>Elsewhere</p>
        <ul className='cl-panel__links'>
          <li>
            <a href={LINKEDIN} {...out}>
              LinkedIn <ArrowUpRight />
            </a>
          </li>
          <li>
            <a href={CV} download>
              Download CV <Download />
            </a>
          </li>
          <li>
            <a href={FIVERR} {...out}>
              Fiverr <ArrowUpRight />
            </a>
          </li>
        </ul>
        <p className='cl-panel__foot'>
          Belgrade, Serbia &middot; <LocalTime />
        </p>
      </div>
    </div>
  </>
);

// ---------- 03 Questions ----------

const TOPICS = [
  'Full-time role',
  'Contract',
  'Freelance project',
  'Something else',
];

const FIGS = [
  { big: '15+', text: 'years of building for the web' },
  { big: '200+', text: 'projects completed in 30+ countries' },
  { big: '5.0', text: 'Top Rated Seller on Fiverr, from 29 reviews' },
];

const Step = ({
  n,
  q,
  hint,
  children,
}: {
  n: string;
  q: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div className='cl-step'>
    <span className='cl-step__n'>{n}</span>
    <p className='cl-step__q'>
      {q}
      {hint && <em>{hint}</em>}
    </p>
    <div className='cl-step__a'>{children}</div>
  </div>
);

const Questions = () => (
  <>
    <div className='wrap cl-top'>
      <Title />
      <div className='cl-actions'>
        <a className='cl-pill cl-pill--solid' href={CV} download>
          Download CV <Download />
        </a>
        <a className='cl-pill' href={LINKEDIN} {...out}>
          LinkedIn <ArrowUpRight />
        </a>
      </div>
    </div>
    <div className='wrap cl-body cl-body--questions'>
      <form className='cl-steps'>
        <Step n='01' q='What’s your name?'>
          <div className='cl-steps__pair'>
            <input aria-label='First name' placeholder='First name' />
            <input aria-label='Last name' placeholder='Last name' />
          </div>
        </Step>
        <Step n='02' q='Where can I reach you?'>
          <input
            type='email'
            aria-label='Email'
            placeholder='name@company.com'
          />
        </Step>
        <Step n='03' q='Which company?' hint='Optional'>
          <input aria-label='Company' placeholder='Company name' />
        </Step>
        <Step n='04' q='What is it about?'>
          <div className='cl-chips'>
            {TOPICS.map((topic) => (
              <label key={topic} className='cl-chip'>
                <input type='radio' name='topic' />
                <span>{topic}</span>
              </label>
            ))}
          </div>
        </Step>
        <Step n='05' q='Tell me more'>
          <textarea
            rows={4}
            aria-label='Message'
            placeholder='The role, the team, the timeline'
          />
        </Step>
        <div className='cl-end cl-steps__end'>
          <Agree />
          <Send />
        </div>
      </form>
      <div className='cl-figs'>
        <ul>
          {FIGS.map((fig) => (
            <li key={fig.big}>
              <b>{fig.big}</b>
              <span>{fig.text}</span>
            </li>
          ))}
        </ul>
        <div className='cl-map'>
          <Map className='h-full min-h-64' />
        </div>
      </div>
    </div>
  </>
);

// ---------- 04 Card ----------

const Fill = ({
  label,
  type = 'text',
  wide,
  area,
}: {
  label: string;
  type?: string;
  wide?: boolean;
  area?: boolean;
}) =>
  area ? (
    <textarea
      className='cl-fill cl-fill--wide'
      rows={5}
      aria-label={label}
      placeholder={label}
    />
  ) : (
    <input
      className={`cl-fill ${wide ? 'cl-fill--wide' : ''}`}
      type={type}
      aria-label={label}
      placeholder={label}
    />
  );

const Card = () => (
  <>
    <div className='wrap cl-top'>
      <Title />
      <div className='cl-coords'>
        <p className='eyebrow'>Based in</p>
        <p className='cl-coords__big'>
          44.82&deg; N
          <br />
          20.46&deg; E
        </p>
        <p className='cl-coords__sub'>
          Belgrade, Serbia &middot; <LocalTime />
        </p>
      </div>
    </div>
    <div className='wrap cl-body'>
      <div className='cl-card dark'>
        <form className='cl-card__form'>
          <p className='cl-h3 cl-fill--wide'>Send me a message</p>
          <Fill label='First name' />
          <Fill label='Last name' />
          <Fill label='Company (optional)' />
          <Fill label='Email' type='email' />
          <Fill label='Subject' wide />
          <Fill label='Your message' area />
          <div className='cl-end cl-fill--wide'>
            <Agree />
            <Send />
          </div>
        </form>
        <div className='cl-card__me'>
          <Image
            src='/petar_trifunovic.jpg'
            alt=''
            width={480}
            height={480}
            className='cl-card__img'
          />
          <p className='cl-card__name'>Petar Trifunovic</p>
          <p className='cl-card__role'>
            Full-stack developer &amp; UI/UX designer
          </p>
          <ul className='cl-card__links'>
            <li>
              <a href={LINKEDIN} {...out}>
                LinkedIn <ArrowUpRight />
              </a>
            </li>
            <li>
              <a href={CV} download>
                Download CV <Download />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </>
);

// ---------- 05 Quiet ----------

const Box = ({
  label,
  type = 'text',
  wide,
  area,
}: {
  label: string;
  type?: string;
  wide?: boolean;
  area?: boolean;
}) => (
  <label className={`cl-box ${wide ? 'cl-box--wide' : ''}`}>
    <span>{label}</span>
    {area ? <textarea rows={5} /> : <input type={type} />}
  </label>
);

const Quiet = () => (
  <>
    <div className='wrap cl-top'>
      <Title />
      <a href='#cl-quiet-form' className='cl-arrow'>
        <LineArrowDownRight />
        <span className='sr-only'>Go to the form</span>
      </a>
    </div>
    <div className='wrap cl-body cl-body--quiet'>
      <div className='cl-quiet__side'>
        <p className='cl-h3'>Send me a message</p>
        <p className='cl-quiet__text'>
          Tell me about the role or the project. I read every message and reply
          within a working day.
        </p>
        <dl className='cl-mini'>
          <div>
            <dt>Location</dt>
            <dd>Belgrade, Serbia</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>Open to full-time roles</dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            <dd>
              <a href={LINKEDIN} {...out}>
                LinkedIn
              </a>
              {' · '}
              <a href={CV} download>
                CV
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <form id='cl-quiet-form' className='cl-boxes'>
        <Box label='First name' />
        <Box label='Last name' />
        <Box label='Company (optional)' />
        <Box label='Email' type='email' />
        <Box label='Subject' wide />
        <Box label='Message' wide area />
        <div className='cl-end cl-box--wide'>
          <Agree />
          <Send />
        </div>
      </form>
    </div>
  </>
);

const IDEAS = [
  {
    n: '01',
    title: 'Details',
    note: 'In place of the badge, a line saying you are available, with the time in Belgrade. The form is fields on a single hairline each, the labels above. On the right, the facts an employer looks for, as a list between hairlines.',
    body: <Details />,
  },
  {
    n: '02',
    title: 'Letter',
    note: 'In place of the badge, your portrait and the reply time. The form reads as a sentence the visitor fills in. On the right, a dark panel with LinkedIn, the CV and Fiverr.',
    body: <Letter />,
  },
  {
    n: '03',
    title: 'Questions',
    note: 'In place of the badge, the CV and LinkedIn as two buttons. The form asks numbered questions, one per row, with the topic picked from chips. On the right, the numbers large, over the map.',
    body: <Questions />,
  },
  {
    n: '04',
    title: 'Card',
    note: 'In place of the badge, the coordinates of Belgrade and the local time. Below, one dark card: the form on the left, your portrait, role and links on the right, like a business card.',
    body: <Card />,
  },
  {
    n: '05',
    title: 'Quiet',
    note: 'In place of the badge, only a large thin arrow down to the form. A short text and the details on the left, the fields in boxes with their labels inside on the right. The calmest.',
    body: <Quiet />,
  },
];

export default function ContactLab() {
  return (
    <>
      <SiteHeader />
      <main id='main' className='cl'>
        {IDEAS.map((idea) => (
          <section
            key={idea.n}
            className='cl-block light'
            aria-label={`Idea ${idea.n}, ${idea.title}`}
          >
            <Idea n={idea.n} title={idea.title} note={idea.note} />
            {idea.body}
          </section>
        ))}
      </main>
    </>
  );
}
