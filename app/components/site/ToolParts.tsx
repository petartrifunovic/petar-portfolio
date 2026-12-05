import Image from 'next/image';
import type { Tool } from './toolset';

/** A tool's logo. One with a white version comes twice, and the theme shows the one that reads. */
export const Logo = ({ tool, size = 22 }: { tool: Tool; size?: number }) =>
  tool.onDark ? (
    <>
      <Image src={tool.icon} alt='' width={size} height={size} className='kit__logo kit__logo--light' />
      <Image src={tool.onDark} alt='' width={size} height={size} className='kit__logo kit__logo--dark' />
    </>
  ) : (
    <Image src={tool.icon} alt='' width={size} height={size} className='kit__logo' />
  );

/** Atlassian's wordmark over what of it is in daily use */
export const Atlassian = () => (
  <div className='kit__badge'>
    <span className='kit__mark'>
      <Image src='/atlassian.svg' alt='Atlassian' width={145} height={18} className='kit__word' />
    </span>
    <b className='kit__badge-title'>Atlassian workflow</b>
    <span className='kit__badge-text'>
      Jira for planning and tracking the work, alongside GitHub and GitLab
    </span>
  </div>
);

/** Adobe's mark over the line the old web design section had */
export const Adobe = () => (
  <div className='kit__badge'>
    <span className='kit__mark'>
      <Image src='/adobe.svg' alt='Adobe' width={36} height={32} className='kit__tile' />
    </span>
    <b className='kit__badge-title'>Master at Adobe</b>
    <span className='kit__badge-text'>Photoshop, Illustrator and XD, alongside Figma and Sketch</span>
  </div>
);
