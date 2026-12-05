import LetterForm from '../forms/LetterForm';
import LocalTime from './LocalTime';

const LINKEDIN = 'https://www.linkedin.com/in/petar-trifunovic-09b83279/';
const CV = '/petar-trifunovic-cv.pdf';

// What an employer looks for first
const details = [
  { term: 'Based in', value: 'Belgrade, Serbia' },
  { term: 'Local time', value: <LocalTime /> },
  { term: 'Open to', value: 'Full-time roles, remote or hybrid' },
];

/*
  The closing chapter. The title is set like "Selected work" (a regular line over a bold one),
  with the availability and the time in Belgrade beside it. Below, the form written as a letter,
  and a dark panel with the reply time, the details and the links.
*/
const Contact = () => (
  <section id='contact' className='sec light' aria-labelledby='contact-title'>
    <div className='wrap'>
      <div className='flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between'>
        <div data-reveal>
          <p className='eyebrow'>Contact</p>
          <h2
            id='contact-title'
            className='h2 mt-8 text-[clamp(56px,9.4vw,168px)] leading-[0.9] tracking-[-0.03em] uppercase'
          >
            <span className='block font-normal'>Get in</span>{' '}
            <span className='block font-bold'>touch.</span>
          </h2>
          <p className='lead mt-8 max-w-md'>
            Have a question or a project in mind? Send me a message.
          </p>
        </div>

        <div data-reveal className='contact-status lg:mb-2'>
          <p className='contact-status__line'>
            <span className='contact-dot' aria-hidden='true' />
            Available for new roles
          </p>
          <p className='contact-status__sub'>
            Belgrade, Serbia &middot; <LocalTime />
          </p>
        </div>
      </div>

      <div className='mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-20'>
        <div id='contact-form' data-reveal>
          <LetterForm />
        </div>

        <div data-reveal className='contact-side dark'>
          <p className='contact-side__status'>Usually replies within a day</p>
          <dl className='contact-side__details'>
            {details.map((detail) => (
              <div key={detail.term}>
                <dt>{detail.term}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
          <ul className='contact-side__links'>
            <li>
              <a href={LINKEDIN} target='_blank' rel='noreferrer'>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={CV} download>
                Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
