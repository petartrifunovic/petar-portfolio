import Portfolio from '../portfolio/Portfolio';

/*
  The first of the two stacked sheets: the accent yellow, full width. It opens on the work running
  across the screen over the title (Portfolio), and closes with a word on what the work is.
*/
const Work = () => (
  <section
    id='portfolio'
    aria-labelledby='work-title'
    data-tone='ink'
    className='sheet-yellow'
  >
    <Portfolio
      title={
        <h2
          id='work-title'
          className='h2 text-[clamp(56px,9.4vw,168px)] leading-[0.9] tracking-[-0.03em] uppercase'
        >
          {/* as the page scrolls (data-px, PageEffects) the first line drifts slowly right and
              the second, set in a little, slides left */}
          <span className='block font-normal' data-px='-120'>
            Selected
          </span>{' '}
          <span className='ml-[0.6em] block font-bold' data-px='240'>
            Work
          </span>
        </h2>
      }
    />

    <div className='wrap pb-[clamp(80px,10vw,160px)]'>
      <div
        data-reveal
        className='grid gap-6 border-t border-(--line) pt-8 lg:grid-cols-2 lg:gap-16'
      >
        <p className='text-[clamp(24px,2.3vw,36px)] leading-[1.08] tracking-[-0.035em]'>
          Products, interfaces and brands, designed and built end to end
        </p>
        <p className='lead'>
          A selection of recent work: web apps and dashboards I designed and
          built, from the data model to the interface, and the identities, print
          and app icons around them.
        </p>
      </div>
    </div>
  </section>
);

export default Work;
