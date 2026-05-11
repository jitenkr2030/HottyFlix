import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner-toaster';
import { Providers } from './providers';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'HottyFlix | Premium Regional Entertainment',
  description: 'Stream bold regional entertainment, short dramas, and exclusive creator content. Watch anywhere, anytime.',
  keywords: ['OTT', 'streaming', 'regional content', 'drama', 'entertainment', 'hottyflix'],
  authors: [{ name: 'HottyFlix' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'HottyFlix',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'HottyFlix',
    title: 'HottyFlix | Premium Regional Entertainment',
    description: 'Stream bold regional entertainment, short dramas, and exclusive creator content.',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HottyFlix | Premium Regional Entertainment',
    description: 'Stream bold regional entertainment, short dramas, and exclusive creator content.',
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-hotty-black text-hotty-light font-sans antialiased">
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}