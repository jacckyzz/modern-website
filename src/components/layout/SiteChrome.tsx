'use client';

import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

/**
 * Renders the existing site Header/Footer only for non-portfolio routes.
 * The /portfolio route ships its own chrome and full-bleed layout.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPortfolio = pathname?.startsWith('/portfolio') ?? false;

  if (isPortfolio) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  );
}