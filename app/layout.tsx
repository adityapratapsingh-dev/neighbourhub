import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'NeighbourHub — Trusted local professionals',
    template: '%s · NeighbourHub',
  },
  description:
    'Find and book trusted local cleaners, plumbers, electricians, tutors and more. Compare real reviews, transparent rates and availability near you.',
  keywords: [
    'local services',
    'marketplace',
    'plumber',
    'cleaner',
    'electrician',
    'tutor',
    'handyman',
    'neighbourhood',
  ],
  openGraph: {
    title: 'NeighbourHub — Trusted local professionals',
    description:
      'Find and book trusted local professionals instantly. Compare reviews and rates near you.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeighbourHub',
    description: 'Find and book trusted local professionals instantly.',
  },
};

export const viewport: Viewport = {
  themeColor: '#FF5722',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
