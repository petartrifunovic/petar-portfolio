import { cn } from '@/app/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

const Badge = ({ children, className = '' }: BadgeProps) => {
  return (
    <span
      className={cn(
        'glass inline-flex w-max items-center gap-2 rounded-full px-4 py-1 text-sm',
        'text-text',
        "before:block before:h-2 before:w-2 before:shrink-0 before:rounded-full before:bg-primary before:content-['']",
        className,
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
