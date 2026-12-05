// A full-width green band: the one sentence that says how the work is done, then its two halves.
const Manifesto = () => (
  <section
    aria-labelledby='manifesto-title'
    data-tone='ink'
    className='sheet-yellow relative overflow-hidden rounded-(--sheet-r)'
  >
    <div className='wrap py-[clamp(88px,11vw,190px)]'>
      <h2 id='manifesto-title' className='eyebrow' data-reveal>
        How I work
      </h2>

      <p className='statement mt-10 max-w-[23ch]' data-reveal>
        I care just as much about how something works <b>underneath</b> as about
        how it looks on the <b>surface.</b>
      </p>

      <div
        data-reveal
        className='mt-16 grid gap-10 border-t border-(--line) pt-10 md:grid-cols-2 md:gap-16'
      >
        <div>
          <p className='text-xs font-semibold tracking-[0.16em] uppercase'>
            01 &middot; Underneath
          </p>
          <p className='mt-4 max-w-[44ch] text-[clamp(19px,1.6vw,23px)] leading-snug font-medium tracking-[-0.015em]'>
            Data models, REST APIs and the authentication around them, then the
            production servers, backups and the deploy that ties them together.
          </p>
        </div>
        <div>
          <p className='text-xs font-semibold tracking-[0.16em] uppercase'>
            02 &middot; On the surface
          </p>
          <p className='mt-4 max-w-[44ch] text-[clamp(19px,1.6vw,23px)] leading-snug font-medium tracking-[-0.015em]'>
            The interface people actually use: intuitive, accessible and easy to
            navigate, carried from the first wireframe to a responsive build.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Manifesto;
