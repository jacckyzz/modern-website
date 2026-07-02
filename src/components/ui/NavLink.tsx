'use client';

import Link from 'next/link';
import { cn } from '@/utils/cn';

interface NavLinkProps {
  href: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
}

export function NavLink({ href, label, icon, active = false }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium tracking-tight transition-colors duration-200',
        active
          ? 'text-[var(--ink)] bg-[var(--accent-soft)]'
          : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
      )}
    >
      {icon && <span className="h-4 w-4 text-[var(--ink-4)] group-hover:text-[var(--ink-2)] transition-colors">{icon}</span>}
      <span className="link-underline">{label}</span>
    </Link>
  );
}