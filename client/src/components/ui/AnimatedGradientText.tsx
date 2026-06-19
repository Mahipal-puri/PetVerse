import { cn } from '@/lib/utils';

interface AnimatedGradientTextProps {
  children: React.ReactNode;
  className?: string;
  from?: string;
  via?: string;
  to?: string;
}

export function AnimatedGradientText({
  children,
  className,
  from = 'from-brand-500',
  via = 'via-amber-400',
  to = 'to-rose-500',
}: AnimatedGradientTextProps) {
  return (
    <span
      className={cn(
        'inline-block bg-clip-text text-transparent bg-gradient-to-r animate-gradient-x',
        from,
        via,
        to,
        className,
      )}
    >
      {children}
    </span>
  );
}
