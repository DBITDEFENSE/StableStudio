import './globals.css';

import type { Metadata } from 'next';

import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'Doppel — Your business, duplicated.',
  description:
    'Doppel delivers live AI avatars for small businesses. White-glove onboarding, custom knowledge, integrations, and guardrails.',
  metadataBase: new URL('https://doppel.example.com'),
  openGraph: {
    title: 'Doppel — Your business, duplicated.',
    description:
      'Meet Doppel. Your live AI avatar for sales, support, and bookings. White-glove onboarding with custom knowledge.',
    url: 'https://doppel.example.com',
    siteName: 'Doppel',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Doppel live AI avatar'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doppel — Your business, duplicated.',
    description:
      'Meet Doppel. Your live AI avatar for sales, support, and bookings. White-glove onboarding with custom knowledge.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="min-h-screen bg-night text-textDark">
          <SiteHeader />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
