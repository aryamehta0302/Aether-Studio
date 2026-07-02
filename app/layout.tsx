import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import { AppProviders } from '@/shared/providers';

import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: {
    default: 'Aether Studio',
    template: '%s | Aether Studio'
  },
  description: 'Aether Studio is an enterprise AI operations platform for building, evaluating, and governing assistants.',
  applicationName: 'Aether Studio',
  authors: [{ name: 'Aether Studio' }],
  creator: 'Aether Studio',
  publisher: 'Aether Studio',
  keywords: ['enterprise AI', 'AI operations', 'assistant governance', 'prompt management', 'evaluation platform'],
  robots: {
    index: false,
    follow: false
  },
  openGraph: {
    title: 'Aether Studio',
    description: 'Build, evaluate, and govern enterprise AI.',
    type: 'website'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-background font-sans text-foreground antialiased`} suppressHydrationWarning>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
