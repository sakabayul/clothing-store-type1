'use client';

import Link from 'next/link';
import { Mail, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTiktok, FaCcVisa, FaCcMastercard } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-muted/30 text-foreground">
      {/* Top Section: Trust Badges / Value Proposition */}
      <div className="border-b border-border bg-muted/50">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h5 className="font-semibold text-sm">Gratis Ongkir</h5>
              <p className="text-xs text-muted-foreground">Minimal transaksi Rp 500.000</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <RotateCcw className="h-6 w-6" />
            </div>
            <div>
              <h5 className="font-semibold text-sm">14 Hari Pengembalian</h5>
              <p className="text-xs text-muted-foreground">Garansi ukuran tidak pas atau cacat</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h5 className="font-semibold text-sm">Pembayaran Aman</h5>
              <p className="text-xs text-muted-foreground">Enkripsi SSL & Payment Gateway resmi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Links & Newsletter */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          
          {/* Brand & Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-primary">
              Toko Baju
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Menyediakan koleksi pakaian fashion terkini dengan kualitas premium dan harga yang tetap terjangkau.
            </p>
            <div className="space-y-2 pt-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Dapatkan Info Promo & Diskon
              </h5>
              <form className="flex max-w-sm items-center gap-2" onSubmit={(e) => e.preventDefault()}>
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input 
                    type="email" 
                    placeholder="Alamat email Anda" 
                    className="pl-9 h-9 bg-background focus-visible:ring-primary"
                  />
                </div>
                <Button type="submit" size="sm" className="h-9 px-4">
                  Join
                </Button>
              </form>
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Customer Service</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><Link href="/contact" className="transition-colors hover:text-primary">Contact Us</Link></li>
                <li><Link href="/faqs" className="transition-colors hover:text-primary">FAQs</Link></li>
                <li><Link href="/returns" className="transition-colors hover:text-primary">Returns & Exchanges</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Information</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><Link href="/privacy" className="transition-colors hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="/terms" className="transition-colors hover:text-primary">Terms & Conditions</Link></li>
                <li><Link href="/shipping" className="transition-colors hover:text-primary">Shipping Info</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Follow Us</h4>
              <div className="flex gap-3">
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hover:text-primary hover:border-primary" asChild>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FaInstagram className="h-4 w-4" />
                    <span className="sr-only">Instagram</span>
                  </a>
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hover:text-primary hover:border-primary" asChild>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <FaFacebook className="h-4 w-4" />
                    <span className="sr-only">Facebook</span>
                  </a>
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hover:text-primary hover:border-primary" asChild>
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                    <FaTiktok className="h-4 w-4" />
                    <span className="sr-only">TikTok</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Section: Copyright & Payments */}
      <div className="border-t border-border bg-muted/50 py-6">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Toko Baju Online. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-muted-foreground/60">
            <span className="text-[10px] font-semibold uppercase tracking-wider mr-1">We Accept:</span>
            <FaCcVisa className="h-5 w-7 transition-colors hover:text-foreground" />
            <FaCcMastercard className="h-5 w-7 transition-colors hover:text-foreground" />
          </div>
        </div>
      </div>
    </footer>
  );
}