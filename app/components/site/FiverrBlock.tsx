import Image from 'next/image';
import { cn } from '@/app/utils/cn';
import { Stars } from './icons';

const FIVERR_URL = 'https://www.fiverr.com/petar_rs?public_mode=true';

// The Fiverr standing, quiet and in greys: the logo (white with its green dot on a dark sheet)
// beside the stars in the type's colour, the score and the review count, then the seller title
// with a link to the profile. The logo follows the theme (a .dark sheet counts as dark).
const FiverrBlock = ({ className = '' }: { className?: string }) => (
  <div className={cn('text-sm', className)}>
    <div className='flex items-start gap-4'>
      <Image
        src='/fiverr_logo_dark.svg'
        alt='Fiverr'
        width={100}
        height={30}
        className='h-auto w-20 dark:hidden'
      />
      <Image
        src='/fiverr_logo_light.svg'
        alt='Fiverr'
        width={100}
        height={30}
        className='hidden h-auto w-20 dark:block'
      />
      <div className='mt-0.5'>
        <Stars className='text-[12px] text-title' />
        <p className='mt-1 flex flex-wrap gap-x-3 text-muted'>
          <span>
            Fiverr Score: <b className='font-semibold text-title'>5.0</b>
          </span>
          <span>
            Reviews: <b className='font-semibold text-title'>29</b>
          </span>
        </p>
      </div>
    </div>
    <p className='mt-3 text-muted'>
      Top Rated Seller &middot;{' '}
      <a
        href={FIVERR_URL}
        target='_blank'
        rel='noopener noreferrer'
        className='text-title underline decoration-1 underline-offset-4'
      >
        Profile on Fiverr
        <span className='sr-only'> (opens in a new tab)</span>
      </a>
    </p>
  </div>
);

export default FiverrBlock;
