'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAVIGATION_ITEMS, PERSON } from '@/utils/constants';
import { cn } from '@/utils/cn';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    const clean = href.replace('/#', '/').replace('/#', '/');
    if (clean === '/') return pathname === '/';
    return pathname.startsWith(clean.split('#')[0]);
  };

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300 border-b',
        scrolled
          ? 'bg-[var(--bg-scrim)] backdrop-blur-md border-[var(--rule)]'
          : 'bg-transparent border-transparent'
      )}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Wordmark */}
          <Link href="/" className="flex items-baseline gap-2 group">
            <span className="text-base font-semibold tracking-tight text-[var(--ink)]">
              Sampada Agutale
            </span>
            <span className="hidden sm:inline text-xs text-[var(--ink-4)] font-mono">
              /portfolio
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative px-3.5 py-2 text-sm font-medium tracking-tight transition-colors duration-200',
                  isActive(item.href)
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
                )}
              >
                <span className="link-underline">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href={`mailto:${PERSON.email}`}
              className="text-sm font-medium tracking-tight text-[var(--ink)] border border-[var(--ink)] rounded-md px-3.5 py-1.5 transition-all duration-300 hover:bg-[var(--ink)] hover:text-[var(--bg)] active:scale-[0.98]"
            >
              Get in touch
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span
              className={cn(
                'block w-5 h-px bg-[var(--ink)] transition-transform duration-300',
                open && 'translate-y-[3px] rotate-45'
              )}
            />
            <span
              className={cn(
                'block w-5 h-px bg-[var(--ink)] transition-transform duration-300',
                open && '-translate-y-[3px] -rotate-45'
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--rule)] bg-[var(--bg-scrim)] backdrop-blur-md animate-fade-in">
          <nav className="px-5 py-4 flex flex-col">
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-[var(--ink-2)] border-b border-[var(--rule)] last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${PERSON.email}`}
              onClick={() => setOpen(false)}
              className="mt-3 text-sm font-medium text-[var(--ink)] border border-[var(--ink)] rounded-md px-3.5 py-2 text-center"
            >
              Get in touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}