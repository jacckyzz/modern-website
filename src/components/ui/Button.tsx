'use client';

import React from 'react';
import { cn } from '@/utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'font-medium tracking-tight inline-flex items-center justify-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:-translate-y-px active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50 disabled:pointer-events-none';

    const variants = {
      primary:
        'bg-[var(--ink)] text-[var(--bg)] hover:bg-white focus-visible:ring-[var(--ink)] shadow-[0_10px_30px_-12px_rgba(255,255,255,0.4)]',
      secondary:
        'glass text-[var(--ink-2)] border border-[var(--rule-strong)] hover:border-[var(--cat, var(--accent-analytics-border))] hover:bg-[var(--cat-soft, var(--accent-soft))] focus-visible:ring-[var(--rule-strong)]',
      outline:
        'bg-transparent text-[var(--ink)] border border-[var(--rule-strong)] hover:border-[var(--cat, var(--accent-analytics))] hover:bg-[var(--cat-soft, var(--accent-soft))] hover:text-[var(--ink)] focus-visible:ring-[var(--rule-strong)]',
      ghost:
        'bg-transparent text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--accent-soft)] focus-visible:ring-[var(--rule-strong)]',
    };

    const sizes = {
      sm: 'px-3.5 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-7 py-3.5 text-base',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], fullWidth && 'w-full', className)}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;