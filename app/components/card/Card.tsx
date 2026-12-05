import { cn } from '@/app/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  inset?: 'default' | 'none';
  variant?: 'default' | 'accent' | 'primary';
  /** Every card carries one oversized corner, top right. */
  corner?: 'none' | 'sm' | 'md' | 'lg';
  elevate?: boolean;
  style?: React.CSSProperties;
}

const Card = ({
  children,
  className = '',
  inset = 'default',
  variant = 'default',
  corner = 'md',
  elevate = true,
  style,
}: CardProps) => {
  const insets = {
    default: 'p-4',
    none: 'p-0',
  };

  const variants = {
    default: 'glass',
    accent: 'bg-accent-500',
    primary: 'bg-primary-500',
  };

  const corners = {
    none: 'rounded-2xl',
    sm: 'rounded-xl rounded-tr-(--corner-sm)',
    md: 'rounded-2xl rounded-tr-(--corner-md)',
    lg: 'rounded-2xl rounded-tr-(--corner-lg)',
  };

  return (
    <div
      style={style}
      className={cn(
        'transition duration-200 ease-in-out',
        elevate && 'elevate',
        variants[variant],
        corners[corner],
        insets[inset],
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Card;
