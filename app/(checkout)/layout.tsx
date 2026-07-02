'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, Shirt } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CheckoutLayoutProps {
  children: React.ReactNode;
}

export default function CheckoutLayout({ children }: CheckoutLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      
      {/* 1. MINIMALIST CHECKOUT HEADER */}
      <header className="w-full border-b border-border/60 bg-background sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl h-16 flex items-center justify-between">
          
          {/* Tombol Kembali ke Keranjang (UX Penyelamat jika user ingin mengubah pesanan) */}
          <Button 
            variant="ghost" 
            size="sm" 
            asChild 
            className="rounded-xl text-muted-foreground hover:text-foreground text-xs font-semibold gap-2 h-9"
          >
            <Link href="/cart">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Kembali ke Keranjang</span>
              <span className="sm:hidden">Keranjang</span>
            </Link>
          </Button>

          {/* Logo Brand Sentral */}
          <Link href="/" className="flex items-center gap-2 group absolute left-1/2 -translate-x-1/2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Shirt className="h-4 w-4" />
            </div>
            <span className="font-black text-base tracking-tight uppercase hidden xs:block">
              Zora<span className="text-primary">Studio</span>
            </span>
          </Link>

          {/* Badge Keamanan (Meningkatkan rasa aman & trust pembeli saat bertransaksi) */}
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/10">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
            <span className="hidden md:inline">Secure Checkout</span>
          </div>

        </div>
      </header>

      {/* 2. MAIN TRANSACTION AREA */}
      {/* Di sinilah form alamat, kurir, dan payment Anda (CheckoutShippingForm, dll.) akan dirender */}
      <div className="flex-1 bg-muted/10 py-6 sm:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {children}
        </div>
      </div>

      {/* 3. TRUST-CENTERED FOOTER */}
      <footer className="w-full border-t border-border/60 bg-background py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-light">
          
          {/* Jaminan Enskripsi Data */}
          <p className="text-center md:text-left leading-relaxed">
            Sistem pembayaran terenkripsi 252-bit SSL. <br className="hidden sm:block md:hidden"/>
            Data pribadi & transaksi Anda dijamin 100% aman.
          </p>
          
          {/* Hak Cipta & Link Bantuan Darurat */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-right">
            <p>© {new Date().getFullYear()} ZoraStudio Checkout.</p>
            <div className="flex items-center gap-4 font-normal">
              <Link href="/help/checkout" className="hover:text-foreground hover:underline transition-all">Butuh Bantuan?</Link>
              <Link href="/terms" className="hover:text-foreground hover:underline transition-all">Syarat Layanan</Link>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}