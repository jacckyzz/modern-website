'use client';

import { cn } from '@/utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'solid' | 'outline' | 'primary' | 'secondary' | 'info' | 'iot' | 'analytics' | 'ai';
  size?: 'sm' | 'md';
}

/**
 * Badge — skill pill with category color-coding + crisp hover micro-animation
 * (scale-up + responsive border glow).
 *   · iot        emerald   · analytics  electric blue   · ai  neon purple
 */
const variants = {
  default:
    'glass text-[var(--ink-3)] border border-[var(--rule-strong)] hover:glow-primary',
  solid:
    'bg-[var(--accent-primary)] text-white border border-[var(--accent-primary)] hover:glow-primary',
  outline:
    'glass text-[var(--ink-3)] border border-[var(--rule-strong)] hover:glow-primary',
  primary:
    'bg-[var(--accent-primary)] text-white border border-[var(--accent-primary)] hover:glow-primary',
  secondary:
    'glass text-[var(--ink-3)] border border-[var(--rule-strong)] hover:glow-primary',
  info:
    'glass text-[var(--ink-3)] border border-[var(--rule-strong)] hover:glow-primary',
  iot:
    'glass text-[var(--accent-iot-text)] border border-[var(--accent-iot-border)] hover:glow-iot',
  analytics:
    'glass text-[var(--accent-analytics-text)] border border-[var(--accent-analytics-border)] hover:glow-analytics',
  ai:
    'glass text-[var(--accent-ai-text)] border border-[var(--accent-ai-border)] hover:glow-ai',
};

const sizes = {
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-3.5 py-1.5 text-sm',
};

export function Badge({
  variant = 'default',
  size = 'md',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md font-medium tracking-tight',
        'transition-[transform,border-color,background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform',
        'hover:-translate-y-px hover:scale-[1.06] motion-reduce:transition-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export default Badge;
