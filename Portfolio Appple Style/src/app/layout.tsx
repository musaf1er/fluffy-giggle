import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Premium Portfolio - Full-Stack Engineer',
  description: 'A premium Apple-inspired personal portfolio website showcasing projects, skills, and experience.',
  keywords: ['portfolio', 'full-stack', 'engineer', 'react', 'nextjs', 'typescript'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Premium Portfolio',
    description: 'A premium Apple-inspired personal portfolio website.',
    url: 'https://portfolio.example.com',
    siteName: 'Portfolio',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1560264357-8d9766d4b pages.com/?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Portfolio',
    description: 'A premium Apple-inspired personal portfolio website.',
    images: ['https://images.unsplash.com/photo-1560264357-8d9766d4b.jpg?w=1200&h=630&fit=crop'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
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
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="canonical" href="https://portfolio.example.com" />
        <meta name="theme-color" content="#84a39f" />
      </head>
      <body>
        <Navbar />
        <main className="overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
