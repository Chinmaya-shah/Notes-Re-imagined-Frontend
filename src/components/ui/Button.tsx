import React from 'react';
import { cn } from '@/utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-button transition-all duration-200 ease-in-out disabled:opacity-50 disabled:pointer-events-none rounded-xl tracking-wide';
    
    const variants = {
      primary: 'bg-primary text-on-primary hover:bg-primary-dark shadow-sm hover:shadow active:scale-[0.98]',
      secondary: 'bg-white text-on-background border border-slate-200 hover:border-primary hover:text-primary active:scale-[0.98]',
      tertiary: 'bg-transparent text-primary hover:underline',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
