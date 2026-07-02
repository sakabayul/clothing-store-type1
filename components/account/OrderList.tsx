'use client';

import Image from 'next/image';

import { formatPrice } from '@/utils';
import { OrderDetailSheet } from './OrderDetailSheet';
import { useState, useMemo } from 'react';
import { Order, OrderStatus } from '@/types/order';
import { Package, Truck, CheckCircle2, XCircle, Clock, Search } from 'lucide-react';
import { Badge, Button, Card, CardContent, Input, Tabs, TabsList, TabsTrigger } from '@/components/ui';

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

export function OrderList() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Helper Styling Status Badge Global Token
  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return { text: "Menunggu Pembayaran", icon: Clock, className: "bg-amber-500/10 text-amber-600 border-amber-500/10" };
      case 'PROCESSING': return { text: "Diproses", icon: Package, className: "bg-blue-500/10 text-blue-600 border-blue-500/10" };
      case 'SHIPPED': return { text: "Dikirim", icon: Truck, className: "bg-purple-500/10 text-purple-600 border-purple-500/10" };
      case 'DELIVERED': return { text: "Selesai", icon: CheckCircle2, className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/10" };
      case 'CANCELLED': return { text: "Dibatalkan", icon: XCircle, className: "bg-destructive/10 text-destructive border-destructive/10" };
    }
  };

  // 💥 CLIENT FILTER ENGINE
  const filteredOrders = useMemo(() => {
    return DUMMY_ORDERS.filter(order => {
      // 1. Filter Kategori Tab
      if (activeTab === 'ongoing' && ['DELIVERED', 'CANCELLED'].includes(order.status)) return false;
      if (activeTab === 'completed' && order.status !== 'DELIVERED') return false;
      if (activeTab === 'cancelled' && order.status !== 'CANCELLED') return false;

      // 2. Filter Search Bar (Nomor Invoice atau Nama Produk)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchInvoice = order.invoiceNumber.toLowerCase().includes(query);
        const matchProduct = order.items.some(item => item.name.toLowerCase().includes(query));
        return matchInvoice || matchProduct;
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* FILTER CONTROL PANEL */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
          <TabsList className="grid grid-cols-4 bg-muted/60 p-1 rounded-xl w-full md:w-[480px] h-10">
            <TabsTrigger value="all" className="text-xs font-semibold rounded-lg">Semua</TabsTrigger>
            <TabsTrigger value="ongoing" className="text-xs font-semibold rounded-lg">Berjalan</TabsTrigger>
            <TabsTrigger value="completed" className="text-xs font-semibold rounded-lg">Selesai</TabsTrigger>
            <TabsTrigger value="cancelled" className="text-xs font-semibold rounded-lg">Batal</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search Bar Invoice / Produk */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari nomor invoice / produk..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 rounded-xl border-border/80 text-xs focus-visible:ring-primary/20"
          />
        </div>
      </div>

      {/* RENDER KARTU PESANAN */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border/80 rounded-2xl bg-muted/10">
          <Package className="h-10 w-10 mx-auto text-muted-foreground/60 mb-3" />
          <p className="text-sm font-medium text-muted-foreground">Tidak ada riwayat transaksi yang cocok.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            const StatusIcon = statusConfig.icon;
            const firstItem = order.items[0];
            const extraItemsCount = order.items.length - 1;

            return (
              <Card key={order.id} className="border border-border/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 bg-card">
                <CardContent className="p-0">
                  
                  {/* Card Header */}
                  <div className="p-4 bg-muted/30 border-b border-border/50 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="font-bold text-foreground tracking-tight">{order.invoiceNumber}</span>
                      <span className="text-muted-foreground font-light">
                        {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    
                    {/* Status Badge */}
                    <Badge variant="outline" className={`font-semibold text-[10px] uppercase tracking-wider py-1 px-2.5 rounded-lg ${statusConfig.className}`}>
                      <StatusIcon className="h-3 w-3 mr-1 shrink-0" />
                      {statusConfig.text}
                    </Badge>
                  </div>

                  {/* Card Body - Main Item Preview */}
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="relative h-16 w-16 rounded-xl overflow-hidden border border-border/60 bg-muted shrink-0">
                        <Image 
                          src={firstItem.image} 
                          alt={firstItem.name} 
                          fill 
                          className="object-cover" 
                          sizes="64px"
                        />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <h4 className="font-bold text-sm sm:text-base text-foreground tracking-tight truncate max-w-[280px] sm:max-w-md">
                          {firstItem.name}
                        </h4>
                        <p className="text-xs text-muted-foreground font-light">
                          Varian: <span className="font-medium text-foreground">{firstItem.variant.color}</span> | Ukuran: <span className="font-medium text-foreground">{firstItem.variant.size}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {firstItem.quantity} x <span className="font-medium text-foreground">{formatPrice ? formatPrice(firstItem.price) : `Rp ${firstItem.price.toLocaleString()}`}</span>
                        </p>
                        
                        {/* Jika beli lebih dari 1 macam baju */}
                        {extraItemsCount > 0 && (
                          <p className="text-[11px] text-primary font-medium pt-1">
                            + {extraItemsCount} produk lainnya
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Total Belanja Kanan */}
                    <div className="flex sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-border/40 border-dashed text-right">
                      <span className="text-xs text-muted-foreground font-light">Total Belanja</span>
                      <span className="font-black text-sm sm:text-lg tracking-tight text-foreground">
                        {formatPrice ? formatPrice(order.totalAmount) : `Rp ${order.totalAmount.toLocaleString()}`}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer - Action Buttons */}
                  <div className="p-4 bg-muted/10 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                    {/* Info kurir jika paket sedang dikirim */}
                    <div className="text-xs font-light text-muted-foreground w-full sm:w-auto text-left">
                      {order.shippingInfo && (
                        <p>
                          {order.shippingInfo.courier}: <span className="font-semibold text-foreground">{order.shippingInfo.receiptNumber}</span>
                        </p>
                      )}
                    </div>

                    {/* Tombol Aksi Opsional */}
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <OrderDetailSheet 
                        order={order} 
                        triggerButton={
                          <Button variant="outline" size="sm" className="h-9 rounded-xl text-xs font-semibold border-border text-muted-foreground hover:text-foreground w-1/2 sm:w-auto">
                            Detail Pesanan
                          </Button>
                        }
                      />
                      <Button size="sm" className="h-9 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm w-1/2 sm:w-auto">
                        Beli Lagi
                      </Button>
                    </div>
                  </div>

                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}