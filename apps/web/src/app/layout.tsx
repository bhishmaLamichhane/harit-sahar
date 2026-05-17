import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Harit Sahar — Smart Waste Management',
    template: '%s | Harit Sahar',
  },
  description:
    'Connecting households, collectors, and recyclers in Kathmandu for a cleaner, greener Nepal.',
  keywords: ['waste management', 'recycling', 'Nepal', 'Kathmandu', 'harit sahar'],
  openGraph: {
    title: 'Harit Sahar',
    description: 'Smart Waste Management & Recycling Platform for Nepal',
    url: 'https://haritsahar.com.np',
    siteName: 'Harit Sahar',
    locale: 'en_US',
    type: 'website',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#2D6A4F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${devanagari.variable}`}>
      <body className="font-inter bg-gray-50 text-gray-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
