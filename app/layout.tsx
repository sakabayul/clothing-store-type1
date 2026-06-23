/**
 * Root Layout
 * Main layout with QueryClientProvider and global styles
 */

import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Inter } from "next/font/google";
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';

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
          <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <Link href="/" className="text-2xl font-bold text-blue-600">
                  Toko Baju
                </Link>
                <div className="flex items-center gap-6">
                  <Link href="/products" className="text-gray-700 hover:text-blue-600 font-medium">
                    Products
                  </Link>
                  <a href="/wishlist" className="text-gray-700 hover:text-blue-600 font-medium">
                    Wishlist
                  </a>
                  <a href="/cart" className="text-gray-700 hover:text-blue-600 font-medium">
                    Cart
                  </a>
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="mt-16 bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h4 className="font-bold mb-4">Tentang Kami</h4>
                  <p className="text-gray-400 text-sm">
                    Toko Baju Online menyediakan koleksi pakaian fashion terkini dengan harga terjangkau
                  </p>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Customer Service</h4>
                  <ul className="text-gray-400 text-sm space-y-2">
                    <li><a href="#" className="hover:text-white">Contact Us</a></li>
                    <li><a href="#" className="hover:text-white">FAQs</a></li>
                    <li><a href="#" className="hover:text-white">Returns</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Information</h4>
                  <ul className="text-gray-400 text-sm space-y-2">
                    <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
                    <li><a href="#" className="hover:text-white">Shipping Info</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Follow Us</h4>
                  <ul className="text-gray-400 text-sm space-y-2">
                    <li><a href="#" className="hover:text-white">Instagram</a></li>
                    <li><a href="#" className="hover:text-white">Facebook</a></li>
                    <li><a href="#" className="hover:text-white">TikTok</a></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-700 pt-8 flex justify-between items-center">
                <p className="text-gray-400 text-sm">&copy; 2026 Toko Baju Online. All rights reserved.</p>
                <div className="flex gap-4 text-gray-400 text-sm">
                  <span>Secure Payment</span>
                  <span>Free Shipping Over 500K</span>
                </div>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
