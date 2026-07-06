import { OrderList } from '@/components/account/order/OrderList';
import type { Metadata } from 'next';
import { findOrdersByUserId } from '@/services/order.service';

import MainContent from '@/components/common/MainContent';

export const metadata: Metadata = {
  title: 'Pesanan Saya | ZoraStudio',
  description: 'Pantau status pengiriman baju dan lihat riwayat transaksi belanja Anda.',
};

const userId = 'usr_01JAB9TW23R8F6';
const orders = await findOrdersByUserId(userId);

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
