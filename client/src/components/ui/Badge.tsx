import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Color = 'emerald' | 'orange' | 'gray' | 'blue' | 'red';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: Color;
}

const colors: Record<Color, string> = {
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  orange: 'bg-brand-50 text-brand-700 ring-brand-200',
  gray: 'bg-gray-100 text-gray-700 ring-gray-200',
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
};

export function Badge({ className, color = 'gray', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset',
        colors[color],
        className,
      )}
      {...props}
    />
  );
}
