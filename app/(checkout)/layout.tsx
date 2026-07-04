import React from 'react';
import { HeaderCheckout, FooterDashboard } from '@/components/layout';

interface CheckoutLayoutProps {
  children: React.ReactNode;
}

export default function CheckoutLayout({ children }: CheckoutLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* 1. MINIMALIST CHECKOUT HEADER */}
      <HeaderCheckout />

      {/* 2. MAIN TRANSACTION AREA */}
      {/* Di sinilah form alamat, kurir, dan payment Anda (CheckoutShippingForm, dll.) akan dirender */}
      <div className="flex-1 bg-muted/10 py-6 sm:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {children}
        </div>
      </div>

      {/* 3. TRUST-CENTERED FOOTER */}
      <FooterDashboard />

    </div>
  );
}