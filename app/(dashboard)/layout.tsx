import React from 'react';

import { Toaster } from '@/components/ui';
import { AccountSidebar } from '@/components/account/AccountSidebar';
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
      <div className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-0 py-10 max-w-7xl text-foreground">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Navigation Aside (Sidebar) */}
            <aside className="w-full lg:w-70 flex-shrink-0 lg:sticky lg:top-24">
              <AccountSidebar />
            </aside>

            {/* Main Content Area */}
            {children}
          </div>
        </div>
      </div>

      {/* MINIMALIST FOOTER KHUSUS DASHBOARD */}
      <FooterDashboard />

      {/* TOASTER untuk menampilkan pesan sukses / error */}
      <Toaster position="top-center" richColors />
    </div>
  );
}
