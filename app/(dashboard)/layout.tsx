'use client';

import React from 'react';
import Link from 'next/link';

import { Header } from '@/components/layout';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      
      {/* GLOBAL DASHBOARD HEADER / NAVBAR */}
      <Header />

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 bg-muted/20">
        {children}
      </div>

      {/* MINIMALIST FOOTER KHUSUS DASHBOARD */}
      <footer className="w-full border-t border-border/60 bg-card py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-light">
          <p>© {new Date().getFullYear()} ZoraStudio. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-4">
            <Link href="/info?tab=terms" className="hover:text-foreground transition-colors">Syarat & Ketentuan</Link>
            <Link href="/info?tab=privacy" className="hover:text-foreground transition-colors">Kebijakan Privasi</Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">Bantuan</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}