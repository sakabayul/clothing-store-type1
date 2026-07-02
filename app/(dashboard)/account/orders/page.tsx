// app/(dashboard)/account/orders/page.tsx
import { AccountSidebar } from '@/components/account/AccountSidebar';
import { OrderList } from '@/components/account/OrderList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pesanan Saya | ZoraStudio',
  description: 'Pantau status pengiriman baju dan lihat riwayat transaksi belanja Anda.',
};

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl text-foreground bg-background">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Navigation Aside (Sidebar terintegrasi) */}
        <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24">
          <AccountSidebar currentMenu="orders" />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border/60">
            <div className="space-y-0.5">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Pesanan Saya</h1>
              <p className="text-xs sm:text-sm text-muted-foreground font-light">
                Lacak pengiriman, lihat detail invoice, atau lakukan pembelian ulang pakaian favorit Anda.
              </p>
            </div>
          </div>
          
          {/* Order List Container */}
          <OrderList />
        </main>

      </div>
    </div>
  );
}