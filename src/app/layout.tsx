import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import ScrollProgress from '@/components/ui/ScrollProgress';

export const metadata: Metadata = {
  title: {
    default: 'SG Group — Premium Granite Solutions from India',
    template: '%s | SG Group',
  },
  description:
    'One of India\'s most credible granite suppliers — 8 factories, 45+ granite colours, serving 120+ clients across 15+ nations. Precision-processed natural stone for the world.',
  keywords: [
    'granite supplier India',
    'premium granite',
    'natural stone exporter',
    'granite slab manufacturer',
    'Indian granite',
    'SG Group',
    'granite factory',
    'granite export',
  ],
  openGraph: {
    title: 'SG Group — Premium Granite Solutions from India',
    description:
      'One of India\'s most credible granite suppliers — delivering precision-processed natural stone to architects, developers, and distributors worldwide.',
    type: 'website',
    locale: 'en_US',
    siteName: 'SG Group',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="grain-overlay" suppressHydrationWarning>
        <SmoothScrollProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
