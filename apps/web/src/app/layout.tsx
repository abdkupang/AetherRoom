import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { QueryProvider } from '@/components/providers/QueryProvider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'AetherRoom — Architecture & Interior Design',
    template: '%s | AetherRoom',
  },
  description:
    'Curate, visualize, and refine your interiors with an intelligent platform built for exceptional design.',
  keywords: ['interior design', 'architecture', 'AI design', 'room planner', 'premium'],
  authors: [{ name: 'AetherRoom Studio' }],
  openGraph: {
    type: 'website',
    title: 'AetherRoom — Architecture & Interior Design',
    description: 'Curate and visualize interiors with our intelligent design platform.',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AetherRoom — Architecture & Interior Design',
    description: 'Curate and visualize interiors with our intelligent design platform.',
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
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <QueryProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: 'var(--aether-surface)',
                  color: 'hsl(var(--foreground))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '2px',
                  backdropFilter: 'blur(10px)',
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
                },
                success: {
                  iconTheme: { primary: '#44403c', secondary: '#f5f5f4' },
                },
                error: {
                  iconTheme: { primary: '#7f1d1d', secondary: '#fef2f2' },
                },
              }}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
