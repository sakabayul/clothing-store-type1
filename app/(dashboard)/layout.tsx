'use client';

import React from 'react';
import Link from 'next/link';
import { Shirt, ShoppingBag, Heart, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      
      {/* 1. GLOBAL DASHBOARD HEADER / NAVBAR */}
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <Shirt className="h-5 w-5" />
            </div>
            <span className="font-black text-lg tracking-tight uppercase">
              Zora<span className="text-primary">Studio</span>
            </span>
          </Link>

          {/* Quick Access Right Navigation */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="icon" asChild className="rounded-xl text-muted-foreground hover:text-foreground">
              <Link href="/products">
                <ShoppingBag className="h-5 w-5" />
              </Link>
            </Button>
            
            <Button variant="ghost" size="icon" asChild className="rounded-xl text-muted-foreground hover:text-foreground">
              <Link href="/wishlist">
                <Heart className="h-5 w-5" />
              </Link>
            </Button>

            <Separator orientation="vertical" className="h-5 bg-border/60" />

            {/* Menu Dropdown Profil Ringkas atau Tombol Keluar Langsung di Mobile */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs font-semibold rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive gap-2 h-9"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Keluar</span>
            </Button>
          </div>

        </div>
      </header>

      {/* 2. MAIN CONTENT WRAPPER */}
      {/* children di sini otomatis akan diisi oleh berkas page.tsx yang berada di level bawahnya,
        seperti app/(dashboard)/account/profile/page.tsx yang sudah kita buat sebelumnya.
      */}
      <div className="flex-1 bg-muted/20">
        {children}
      </div>

      {/* 3. MINIMALIST FOOTER KHUSUS DASHBOARD */}
      <footer className="w-full border-t border-border/60 bg-card py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-light">
          <p>© {new Date().getFullYear()} ZoraStudio. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-foreground transition-colors">Syarat & Ketentuan</Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">Kebijakan Privasi</Link>
            <Link href="/help" className="hover:text-foreground transition-colors">Bantuan</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}