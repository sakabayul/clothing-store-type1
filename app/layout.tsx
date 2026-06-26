import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Inter } from "next/font/google";
import { cn } from '@/utils';
import { Footer, Header } from '@/components/layout';

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Toko Baju Online - Fashion E-Commerce',
  description: 'Belanja pakaian fashion berkualitas dengan harga terjangkau',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={cn("font-sans", inter.variable)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-gray-50">
        <Providers>
          {/* Navigation Bar */}
          <Header />

          {/* Main Content  className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"*/}
          <main className="mx-auto pb-8">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
