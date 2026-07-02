import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { portfolioThemeInitScript } from '@/store/portfolio-theme';

export const metadata: Metadata = {
  title: 'Sampada Agutale — Software Developer & IoT Engineer',
  description:
    'Sampada Agutale builds software, IoT systems, and cloud-powered solutions for industrial automation, real-time monitoring, and analytics.',
  keywords: [
    'Sampada Agutale',
    'Software Developer',
    'IoT Engineer',
    'Industrial IoT',
    'Cloud Analytics',
    'ThingsBoard',
    'AWS IoT Core',
    'Computer Vision',
    'Portfolio',
  ],
  authors: [{ name: 'Sampada Agutale' }],
  creator: 'Sampada Agutale',
  openGraph: {
    title: 'Sampada Agutale — Software Developer & IoT Engineer',
    description:
      'Software, IoT systems, and cloud-powered solutions for industrial automation, real-time monitoring, and analytics.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sampada Agutale — Software Developer & IoT Engineer',
    description:
      'Software, IoT systems, and cloud-powered solutions for industrial automation, real-time monitoring, and analytics.',
  },
  robots: { index: true, follow: true },
};

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div data-portfolio>
      <script dangerouslySetInnerHTML={{ __html: portfolioThemeInitScript }} />
      {children}
    </div>
  );
}