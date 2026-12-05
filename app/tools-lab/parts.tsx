import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Tool } from './tools';

/**
  A tool's logo. Where the logo is black and has a white version, the page's theme picks one;
  on a ground that stays dark, or stays light, in both themes (`ground`) that one is used outright.
*/
export const Logo = ({
  tool,
  size = 36,
  ground,
}: {
  tool: Tool;
  size?: number;
  ground?: 'dark' | 'light';
}) => {
  if (tool.onDark && !ground)
    return (
      <>
        <Image src={tool.icon} alt='' width={size} height={size} className='tl-logo tl-logo--light' />
        <Image src={tool.onDark} alt='' width={size} height={size} className='tl-logo tl-logo--dark' />
      </>
    );
  return (
    <Image
      src={ground === 'dark' && tool.onDark ? tool.onDark : tool.icon}
      alt=''
      width={size}
      height={size}
      className='tl-logo'
    />
  );
};

/** Atlassian's wordmark over what of it is in daily use */
export const Atlassian = () => (
  <div className='tl-badge'>
    <span className='tl-badge__mark'>
      <Image src='/atlassian.svg' alt='Atlassian' width={145} height={18} className='tl-badge__word' />
    </span>
    <b className='tl-badge__title'>Atlassian workflow</b>
    <span className='tl-badge__text'>Jira for planning and tracking the work, alongside GitHub and GitLab</span>
  </div>
);

/** Adobe's mark over the old line from the web design section */
export const Adobe = () => (
  <div className='tl-badge'>
    <span className='tl-badge__mark'>
      <Image src='/adobe.svg' alt='Adobe' width={36} height={32} className='tl-badge__tile' />
    </span>
    <b className='tl-badge__title'>Master at Adobe</b>
    <span className='tl-badge__text'>Photoshop, Illustrator and XD, alongside Figma and Sketch</span>
  </div>
);

export const Badge = ({ kind }: { kind: 'atlassian' | 'adobe' }) =>
  kind === 'atlassian' ? <Atlassian /> : <Adobe />;

/** Both marks, small and side by side, for the compact layouts (06-10) */
export const Marks = () => (
  <div className='tl-marks'>
    <p className='tl-mark'>
      <span className='tl-mark__logo'>
        <Image src='/atlassian.svg' alt='Atlassian' width={116} height={14} className='tl-mark__word' />
      </span>
      <span className='tl-mark__text'>
        <b>Atlassian workflow</b>
        Jira, GitHub and GitLab
      </span>
    </p>
    <p className='tl-mark'>
      <span className='tl-mark__logo'>
        <Image src='/adobe.svg' alt='Adobe' width={28} height={25} className='tl-mark__tile' />
      </span>
      <span className='tl-mark__text'>
        <b>Master at Adobe</b>
        Photoshop, Illustrator and XD
      </span>
    </p>
  </div>
);

/** The { } key, cropped to whatever shape its frame gives it */
export const Shot = ({
  className = '',
  sizes,
  children,
}: {
  className?: string;
  sizes: string;
  children?: ReactNode;
}) => (
  <figure className={`tl-shot ${className}`}>
    <Image
      src='/portfolio_petar_trifunovic_coding.png'
      alt='A white key marked { } among dark keys, under a single light'
      fill
      sizes={sizes}
      className='object-cover'
    />
    {children}
  </figure>
);
