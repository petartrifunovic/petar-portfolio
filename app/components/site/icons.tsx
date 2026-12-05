import type { CSSProperties, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Paints a one-colour SVG from /public in the current text colour (use with bg-current). */
export const mask = (url: string): CSSProperties => ({
  maskImage: `url(${url})`,
  WebkitMaskImage: `url(${url})`,
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
  maskSize: 'contain',
  WebkitMaskSize: 'contain',
});

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/*
  The site arrow, from arrow-right-custom-right.svg: a solid shape drawn pointing right in a 569
  square, centred on 284.5,284.5. It takes the text colour and turns about its centre to face
  `point`.
*/
const ARROW_PATH =
  'M475.55,295.8l11.3-11.3-11.3-11.3-176-176-11.3-11.3-22.6,22.6,11.3,11.3,148.7,148.7H82.15v32h343.5l-148.7,148.7-11.3,11.3,22.6,22.6L475.55,295.8Z';

const TURN = {
  right: 0,
  'down-right': 45,
  down: 90,
  'down-left': 135,
  left: 180,
  up: 270,
  'up-right': 315,
} as const;

export type ArrowDirection = keyof typeof TURN;

export const Arrow = ({ point = 'right', ...props }: IconProps & { point?: ArrowDirection }) => (
  <svg viewBox='0 0 569 569' fill='currentColor' aria-hidden='true' {...props}>
    <path d={ARROW_PATH} transform={`rotate(${TURN[point]} 284.5 284.5)`} />
  </svg>
);

export const ArrowRight = (props: IconProps) => <Arrow point='right' {...props} />;

export const ArrowLeft = (props: IconProps) => <Arrow point='left' {...props} />;

export const ArrowUpRight = (props: IconProps) => <Arrow point='up-right' {...props} />;

/* Thin line arrows, drawn at display size beside the giant chapter words */
export const LineArrowDownLeft = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d='M18 6 6 18M6 8.5V18h9.5' />
  </svg>
);

export const LineArrowDownRight = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d='M6 6l12 12M18 8.5V18H8.5' />
  </svg>
);

export const Close = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d='M6 6l12 12M18 6 6 18' />
  </svg>
);

export const MenuLines = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d='M4 9.5h16M4 14.5h16' />
  </svg>
);

export const Check = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d='M4.5 12.5 9.5 17.5 19.5 7' />
  </svg>
);

export const Download = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d='M12 4v11M7 10.5l5 5 5-5M5 20h14' />
  </svg>
);

export const Star = (props: IconProps) => (
  <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
    <path d='M12 2.6l2.85 5.95 6.55.85-4.8 4.55 1.2 6.5L12 17.3l-5.8 3.15 1.2-6.5L2.6 9.4l6.55-.85z' />
  </svg>
);

export const Stars = ({
  className = '',
  label = 'Rated 5 out of 5',
}: {
  className?: string;
  label?: string;
}) => (
  <span role='img' aria-label={label} className={`inline-flex gap-1 ${className}`}>
    {[0, 1, 2, 3, 4].map((n) => (
      <Star key={n} className='h-[1em] w-[1em]' />
    ))}
  </span>
);
