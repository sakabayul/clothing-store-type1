import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Inter } from "next/font/google";
import { cn } from '@/utils';

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Toko Baju Online - Fashion E-Commerce',
  description: 'Belanja pakaian fashion berkualitas dengan harga terjangkau',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={cn("font-sans", inter.variable)}>
      <body className="bg-gray-50">
        <Providers>
          <main className="mx-auto">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
