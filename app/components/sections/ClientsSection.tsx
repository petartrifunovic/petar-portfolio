import { cn } from '@/app/utils/cn';
import Badge from '../badge/Badge';
import Row from '../layout/row/Row';
import Section from '../layout/section/Section';
import TestimonialDeck from '../testimonials/TestimonialDeck';
import { fontDisplay } from '../typography/fonts/Fonts';
import Heading from '../typography/heading/Heading';
import Paragraph from '../typography/paragraph/Paragraph';

const ClientsSection = () => {
  return (
    <Section id='clients' variant='night' className='my-3'>
      <Row>
        <TestimonialDeck
          intro={
            <>
              <Badge className='mb-6'>Testimonials</Badge>
              <Heading
                level={2}
                variant='title'
                className={cn(
                  fontDisplay.className,
                  'text-[clamp(2.5rem,4.6vw,4.25rem)] font-light leading-[0.98] tracking-[-0.04em]',
                )}
              >
                What clients say
              </Heading>
              <Paragraph className='mt-6 max-w-xs'>
                Feedback from people I have worked with.
              </Paragraph>
            </>
          }
        />
      </Row>
    </Section>
  );
};

export default ClientsSection;
