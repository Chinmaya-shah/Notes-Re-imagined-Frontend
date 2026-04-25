import React from 'react';
import { cn } from '@/utils/cn';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor={inputId} className="font-label-sm text-on-background-muted ml-1">
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={cn(
            'w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-body-md text-on-background outline-none transition-all duration-200 placeholder-slate-400',
            'focus:border-primary focus:ring-2 focus:ring-primary/20',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            className
          )}
          {...props}
        />
        {error && <span className="font-label-sm text-red-500 text-[11px] mt-1 ml-1">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
