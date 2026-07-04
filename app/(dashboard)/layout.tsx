import React from 'react';

import { Toaster } from '@/components/ui';
import { Header, FooterDashboard } from '@/components/layout';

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
      <FooterDashboard />
      
      {/* TOASTER untuk menampilkan pesan sukses / error */}
      <Toaster position="top-center" richColors />
    </div>
  );
}