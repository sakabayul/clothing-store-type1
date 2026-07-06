import { Order } from '@/types/order';
import { OrderList } from '@/components/account/order/OrderList';
import type { Metadata } from 'next';

import MainContent from '@/components/common/MainContent';

export const metadata: Metadata = {
  title: 'Pesanan Saya | ZoraStudio',
  description: 'Pantau status pengiriman baju dan lihat riwayat transaksi belanja Anda.',
};

export default function OrdersPage() {
  // DATA DUMMY BERKUALITAS PRODUCTION BUILD
  const DUMMY_ORDERS: Order[] = [
    {
      id: "ord_01J1",
      invoiceNumber: "INV/20260628/ZRA/1092",
      createdAt: "2026-06-28T14:22:00Z",
      status: "SHIPPED",
      totalAmount: 425000,
      shippingAddress: {
        receiverName: "Alex Morgan",
        phone: "081234567890",
        fullAddress: "Jl. Sudirman No. 21, Kav 4, Jakarta Selatan, 12190"
      },
      shippingInfo: {
        courier: "J&T Express",
        receiptNumber: "JT9821102931"
      },
      items: [
        {
          id: "itm_01",
          productId: "prod_shirt_02",
          name: "Type-1 Oversized Casual Shirt",
          image: "https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_800/Type1_Shirt-2_rcgk5i",
          variant: { size: "L", color: "Sage Green" },
          price: 250000,
          quantity: 1
        },
        {
          id: "itm_02",
          productId: "prod_pant_05",
          name: "Slim-Fit Minimalist Chino",
          image: "https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_800/Type1_Shirt-1_ckuudi",
          variant: { size: "32", color: "Charcoal" },
          price: 175000,
          quantity: 1
        }
      ]
    },
    {
      id: "ord_02K3",
      invoiceNumber: "INV/20260615/ZRA/0843",
      createdAt: "2026-06-15T09:10:00Z",
      status: "DELIVERED",
      totalAmount: 185000,
      shippingAddress: {
        receiverName: "Alex Morgan",
        phone: "081234567890",
        fullAddress: "Jl. Sudirman No. 21, Kav 4, Jakarta Selatan, 12190"
      },
      shippingInfo: {
        courier: "Sicepat Reguler",
        receiptNumber: "00341928310"
      },
      items: [
        {
          id: "itm_03",
          productId: "prod_blouse_09",
          name: "Blouse Wanita Ceruti Premium",
          image: "https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_800/Type1_Shirt-2_rcgk5i",
          variant: { size: "M", color: "Broken White" },
          price: 185000,
          quantity: 1
        }
      ]
    }
  ];

  return (
    <MainContent className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border/60">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Pesanan Saya</h1>
          <p className="text-xs sm:text-sm text-foreground">
            Lacak pengiriman, lihat detail invoice, atau lakukan pembelian ulang pakaian favorit Anda.
          </p>
        </div>
      </div>

      {/* Order List Container */}
      <OrderList initialOrders={DUMMY_ORDERS} />
    </MainContent>
  );
}
