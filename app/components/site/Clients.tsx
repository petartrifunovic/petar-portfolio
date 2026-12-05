import TestimonialDeck from '../testimonials/TestimonialDeck';
import FiverrBlock from './FiverrBlock';

// The second stacked sheet: true black (not the ink of the other dark sheets), a full screen tall,
// with the pastel deck beside the heading; the heading and the Fiverr standing stay in greys. On
// a phone the Fiverr standing comes after the deck, not between the heading and it.
const Clients = () => (
  <section
    id='clients'
    aria-labelledby='clients-title'
    data-tone='paper'
    className='dark sheet-black flex min-h-svh flex-col justify-center'
  >
    <div className='wrap py-[clamp(72px,10vh,128px)]'>
      <TestimonialDeck
        intro={
          <div>
            <p className='eyebrow'>Testimonials</p>
            <h2 id='clients-title' className='h2 mt-6'>
              What clients say
            </h2>
            <p className='lead mt-6 max-w-sm'>
              Feedback from people I have worked with.
            </p>
            <FiverrBlock className='mt-10 max-lg:hidden' />
          </div>
        }
      />
      <FiverrBlock className='mt-12 lg:hidden' />
    </div>
  </section>
);

export default Clients;
