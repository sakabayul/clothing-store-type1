'use client';

import React from 'react';
import Link from 'next/link';
import { User, ShoppingBag, MapPin, CreditCard, Ticket, LogOut, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AccountSidebarProps {
  currentMenu: 'profile' | 'orders' | 'addresses' | 'payments' | 'vouchers';
}

export function AccountSidebar({ currentMenu }: AccountSidebarProps) {
  const menuItems = [
    { id: 'profile', name: 'Profil', fullName: 'Info Akun', href: '/account/profile', icon: User },
    { id: 'orders', name: 'Pesanan', fullName: 'Pesanan Saya', href: '/account/orders', icon: ShoppingBag },
    { id: 'addresses', name: 'Alamat', fullName: 'Buku Alamat', href: '/account/addresses', icon: MapPin },
    { id: 'payments', name: 'Bayar', fullName: 'Metode Pembayaran', href: '/account/payments', icon: CreditCard },
    { id: 'vouchers', name: 'Voucher', fullName: 'Voucher Saya', href: '/account/vouchers', icon: Ticket },
  ];

  return (
    <>
      {/* =========================================================================
          1. VERSION MOBILE & TABLET (Tampilan Bawah / Bottom Grid Navigation - < lg)
          ========================================================================= */}
      <div className="block lg:hidden w-full bg-card border border-border/60 rounded-2xl p-3 shadow-xs mb-4">
        {/* Grid Menu untuk Akurasi Jempol */}
        <nav className="grid grid-cols-5 gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentMenu === item.id;
            
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center justify-center pt-2.5 pb-2 px-1 rounded-xl transition-all duration-200 text-center ${
                  isActive
                    ? 'bg-primary !text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                <Icon className={`h-5 w-5 mb-1 shrink-0 transition-transform ${isActive ? 'scale-105' : ''}`} />
                <span className="text-[10px] font-bold tracking-tight block truncate max-w-full">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>


      {/* =========================================================================
          2. VERSION DESKTOP (Tampilan Sidebar Klasik Profesional - >= lg)
          ========================================================================= */}
      <div className="hidden lg:block w-full bg-card border border-border/60 p-4 rounded-2xl shadow-xs sticky top-24">
        <div className="px-3.5 py-2 text-[10px] font-black uppercase tracking-wider text-muted-foreground/60">
          Dashboard Pembeli
        </div>
        
        <nav className="mt-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentMenu === item.id;
            
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold tracking-tight transition-all group ${
                  isActive
                    ? 'bg-primary !text-primary-foreground shadow-sm shadow-primary/10'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.fullName}</span>
                </div>
                {/* Efek panah penunjuk halus khusus mode Desktop */}
                <ChevronRight className={`h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'}`} />
              </Link>
            );
          })}

          <div className="my-3 border-t border-border/50 border-dashed" />

          {/* Tombol Keluar Akun Otentik */}
          <Button
            variant="ghost"
            type="button"
            className="w-full flex items-center justify-start gap-3 h-11 px-3.5 rounded-xl text-xs font-semibold text-destructive hover:text-destructive hover:bg-destructive/5 transition-all"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Keluar Akun</span>
          </Button>
        </nav>
      </div>
    </>
  );
}