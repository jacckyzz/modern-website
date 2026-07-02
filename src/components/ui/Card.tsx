'use client';

import { useRef, useCallback } from 'react';
import { cn } from '@/utils/cn';
import type { CategoryVariant } from '@/utils/badge-category';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  spotlight?: boolean;
  category?: CategoryVariant;
}

/**
 * Card — dark elevated surface with category-aware hover glow.
 * Pass `category` to tint the hover border-glow + accent bar:
 *   · iot (emerald)  · analytics (electric blue)  · ai (neon purple)
 *   · default falls back to the primary accent.
 */
export function Card({ className, hoverable = false, spotlight = false, category, ...props }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      data-category={category && category !== 'default' ? category : undefined}
      onMouseMove={hoverable && spotlight ? handleMove : undefined}
      className={cn(
        'group relative overflow-hidden rounded-xl p-6 will-change-transform',
        'glass border border-[var(--rule)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.4),0_14px_40px_-20px_rgba(0,0,0,0.6)]',
        hoverable && 'card-glow cursor-pointer motion-reduce:transition-none',
        className
      )}
      {...props}
    >
      {hoverable && <span aria-hidden className="card-accent-border" />}
      {hoverable && spotlight && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(220px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--cat) 22%, transparent), transparent 70%)',
          }}
        />
      )}
      {props.children}
    </div>
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mb-5 pb-4 border-b border-[var(--rule)]', className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        'text-lg font-bold tracking-tight text-[var(--ink)] transition-[color,transform] duration-200 ease-out group-hover:text-white motion-reduce:transition-none',
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-[var(--ink-3)] leading-relaxed font-medium', className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('relative', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-5 pt-4 border-t border-[var(--rule)] flex gap-3', className)}
      {...props}
    />
  );
}
