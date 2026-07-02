'use client';

import Link from 'next/link';
import { User, ShoppingBag, MapPin, CreditCard, Ticket, LogOut } from 'lucide-react';

interface AccountSidebarProps {
  currentMenu: 'profile' | 'orders' | 'addresses' | 'payments' | 'vouchers';
}

export function AccountSidebar({ currentMenu }: AccountSidebarProps) {
  const menuItems = [
    { id: 'profile', name: 'Info Akun', href: '/account/profile', icon: User },
    { id: 'orders', name: 'Pesanan Saya', href: '/account/orders', icon: ShoppingBag },
    { id: 'addresses', name: 'Buku Alamat', href: '/account/addresses', icon: MapPin },
    { id: 'payments', name: 'Metode Pembayaran', href: '/account/payments', icon: CreditCard },
    { id: 'vouchers', name: 'Voucher Saya', href: '/account/vouchers', icon: Ticket },
  ];

  return (
    <div className="w-full space-y-2 bg-card border border-border/60 p-4 rounded-2xl shadow-sm">
      <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground/70">
        Dashboard Pembeli
      </div>
      
      <nav className="space-y-1 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 gap-1 lg:gap-0 no-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentMenu === item.id;
          
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-tight transition-all shrink-0 w-auto lg:w-full ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/10'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.name}
            </Link>
          );
        })}

        <div className="hidden lg:block my-2 border-t border-border/60" />

        <button
          type="button"
          className="flex lg:w-full items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-tight text-destructive hover:bg-destructive/10 transition-all shrink-0"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Keluar Akun
        </button>
      </nav>
    </div>
  );
}