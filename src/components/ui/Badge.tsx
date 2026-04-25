import React from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'neutral';
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const baseStyles = 'px-3 py-1 font-label-sm text-[11px] rounded-full inline-flex items-center tracking-widest uppercase font-semibold';
    
    const variants = {
      primary: 'bg-primary/10 text-primary',
      secondary: 'bg-blue-50 text-blue-600',
      outline: 'bg-transparent text-primary border border-primary/20',
      neutral: 'bg-slate-100 text-slate-600',
    };

    return (
      <span
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
