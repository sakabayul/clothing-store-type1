import MainContent from '@/components/common/MainContent';

import { OrderList } from '@/components/account/order/OrderList';
import type { Metadata } from 'next';
import { findUserOrders } from '@/services/order.service';


export const metadata: Metadata = {
  title: 'Pesanan Saya | DWS Fashion',
  description: 'Pantau status pengiriman baju dan lihat riwayat transaksi belanja Anda.',
};

const orders = await findUserOrders();

export default function OrdersPage() {
  return (
    <MainContent className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Pesanan Saya</h1>
          <p className="text-xs sm:text-sm text-foreground">
            Lacak pengiriman, lihat detail invoice, atau lakukan pembelian ulang pakaian favorit Anda.
          </p>
        </div>
      </div>

      {/* Order List Container */}
      <OrderList initialOrders={orders} />
    </MainContent>
  );
}
