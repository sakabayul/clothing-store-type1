'use client';

import Image from 'next/image';
import { formatPrice } from '@/utils';
import { OrderDetailSheet } from './OrderDetailSheet';
import { Order, OrderStatus } from '@/models/order.model';
import { Badge, Button, Card, CardContent } from '@/components/ui';
import { Clock, Package, Truck, CheckCircle2, XCircle } from 'lucide-react';

interface OrderCardProps {
  order: Order;
}

// Token Desain Konfigurasi Status Konten Dinamis
const getStatusConfig = (status: OrderStatus) => {
  switch (status) {
    case 'PENDING': return { text: "Menunggu Pembayaran", icon: Clock, className: "bg-amber-500/10 text-amber-600 border-amber-500/10" };
    case 'PROCESSING': return { text: "Diproses", icon: Package, className: "bg-blue-500/10 text-blue-600 border-blue-500/10" };
    case 'SHIPPED': return { text: "Dikirim", icon: Truck, className: "bg-purple-500/10 text-purple-600 border-purple-500/10" };
    case 'DELIVERED': return { text: "Selesai", icon: CheckCircle2, className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/10" };
    case 'CANCELLED': return { text: "Dibatalkan", icon: XCircle, className: "bg-destructive/10 text-destructive border-destructive/10" };
  }
};

export function OrderCard({ order }: OrderCardProps) {
  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;
  const firstItem = order.items[0];
  const extraItemsCount = order.items.length - 1;

  // Nilai fallback cadangan jika modul formatPrice tidak termuat sempurna
  const displayPrice = (amount: number) => formatPrice ? formatPrice(amount) : `Rp ${amount.toLocaleString('id-ID')}`;

  return (
    <Card className="py-0 border border-border/60 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 bg-card">
      <CardContent className="p-0">
        
        {/* Atas: Identitas Invoice */}
        <div className="p-4 bg-muted/70 border-b border-border flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-bold text-foreground tracking-tight">{order.invoiceNumber}</span>
            <span className="text-muted-foreground">
              {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
          
          <Badge variant="outline" className={`font-semibold text-[10px] uppercase tracking-wider py-1 px-2.5 ${statusConfig.className}`}>
            <StatusIcon className="h-3 w-3 mr-1 shrink-0" aria-hidden="true" />
            {statusConfig.text}
          </Badge>
        </div>

        {/* Tengah: Preview Gambar & Detail Utama Produk */}
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="relative h-16 w-16 rounded-lg overflow-hidden border border-border/60 bg-muted shrink-0">
              <Image 
                src={firstItem.image} 
                alt={firstItem.name} 
                fill 
                className="object-cover" 
                sizes="64px"
                priority={order.status === 'SHIPPED'} // Optimasi LCP untuk paket berjalan
              />
            </div>
            <div className="space-y-1 min-w-0">
              <h4 className="font-bold text-sm sm:text-base text-foreground tracking-tight truncate max-w-[280px] sm:max-w-md">
                {firstItem.name}
              </h4>
              {/* Perubahan: Membaca properti flat (.color dan .size) langsung dari format baru */}
              <p className="text-xs text-muted-foreground">
                Varian: <span className="font-medium text-foreground">{firstItem.color}</span> | Ukuran: <span className="font-medium text-foreground">{firstItem.size}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                {firstItem.quantity} x <span className="font-medium text-foreground">{displayPrice(firstItem.price)}</span>
              </p>
              
              {extraItemsCount > 0 && (
                <p className="text-[11px] text-primary font-medium pt-1">
                  + {extraItemsCount} produk lainnya
                </p>
              )}
            </div>
          </div>

          {/* Perubahan: Mengubah totalAmount ke properti finansial baru order.total */}
          <div className="flex sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-border/40 border-dashed text-right w-full sm:w-auto">
            <span className="text-xs text-muted-foreground">Total Belanja</span>
            <span className="font-black text-sm sm:text-lg tracking-tight text-foreground">
              {displayPrice(order.total)}
            </span>
          </div>
        </div>

        {/* Bawah: Pengiriman & Tombol Navigasi */}
        <div className="p-4 bg-muted/70 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-muted-foreground w-full sm:w-auto text-left">
            {/* Perubahan: Menyesuaikan pembacaan nama pengiriman/resi logistik baru */}
            {order.shippingInfo?.receiptNumber ? (
              <p>
                {order.shippingMethod.name}: <span className="font-semibold text-foreground">{order.shippingInfo.receiptNumber}</span>
              </p>
            ) : (
              <p className="text-muted-foreground/60 font-light italic">
                Metode Pengiriman: {order.shippingMethod.name}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <OrderDetailSheet 
              order={order} 
              triggerButton={
                <Button variant="outline" size="sm" className="h-9 text-xs font-semibold border-border text-foreground hover:text-foreground w-1/2 sm:w-auto rounded-xl">
                  Detail Pesanan
                </Button>
              }
            />
            <Button size="sm" className="h-9 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm w-1/2 sm:w-auto rounded-xl">
              Beli Lagi
            </Button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}