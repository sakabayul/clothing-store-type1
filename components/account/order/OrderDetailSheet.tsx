'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Package, 
  MapPin, 
  CreditCard, 
  Receipt, 
  Truck, 
  Copy,
  CheckCircle2,
  Clock,
  XCircle
} from 'lucide-react';
import { Order, OrderStatus } from '@/models/order.model';
import { toast } from 'sonner';

interface OrderDetailSheetProps {
  order: Order;
  triggerButton?: React.ReactNode;
}

export function OrderDetailSheet({ order, triggerButton }: OrderDetailSheetProps) {
  
  // Format Mata Uang Rupiah Helper
  const formatIDR = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Status Styling Mapper
  const getStatusDetails = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return { text: "Menunggu Pembayaran", className: "bg-amber-500/10 text-amber-600 border-amber-500/10", icon: Clock };
      case 'PROCESSING': return { text: "Sedang Diproses", className: "bg-blue-500/10 text-blue-600 border-blue-500/10", icon: Package };
      case 'SHIPPED': return { text: "Dalam Pengiriman", className: "bg-purple-500/10 text-purple-600 border-purple-500/10", icon: Truck };
      case 'DELIVERED': return { text: "Pesanan Selesai", className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/10", icon: CheckCircle2 };
      case 'CANCELLED': return { text: "Pesanan Dibatalkan", className: "bg-destructive/10 text-destructive border-destructive/10", icon: XCircle };
    }
  };

  const statusInfo = getStatusDetails(order.status);
  const StatusIcon = statusInfo.icon;

  // Fitur Salin No Resi / Invoice Instan
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Berhasil disalin ke papan klip.');
  };

  return (
    <Sheet>
      {/* Tombol pemicu yang fleksibel dari komponen induk */}
      <SheetTrigger asChild>
        {triggerButton || (
          <Button variant="outline" size="sm" className="h-9 text-xs font-semibold border-border text-muted-foreground hover:text-foreground">
            Detail Pesanan
          </Button>
        )}
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-lg overflow-y-auto no-scrollbar rounded-l-xl border-l border-border/60 bg-card p-6 text-foreground">
        <SheetHeader className="space-y-1 text-left">
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-light">
            <Receipt className="h-3.5 w-3.5" />
            <span>Detail Transaksi</span>
          </div>
          <SheetTitle className="text-lg font-black tracking-tight uppercase">
            Invoice Info
          </SheetTitle>
          <SheetDescription className="text-xs font-normal text-muted-foreground">
            Dibuat pada {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          
          {/* 1. STATUS & NO INVOICE BOX */}
          <div className="p-4 bg-muted/30 border border-border/50 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-light">Status Pesanan</span>
              <Badge variant="outline" className={`font-semibold text-[10px] uppercase tracking-wider py-1 px-2.5 ${statusInfo.className}`}>
                <StatusIcon className="h-3 w-3 mr-1 shrink-0" />
                {statusInfo.text}
              </Badge>
            </div>
            <Separator className="bg-border/40" />
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground font-light">Nomor Invoice</span>
              <button 
                onClick={() => copyToClipboard(order.invoiceNumber)}
                className="font-bold flex items-center gap-1 hover:text-primary transition-colors group"
              >
                {order.invoiceNumber}
                <Copy className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            </div>
          </div>

          {/* 2. DAFTAR PRODUK (ORDER ITEMS) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
              <Package className="h-3.5 w-3.5" /> Produk yang Dibeli
            </h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 rounded-lg border border-border/40 bg-background/50">
                  <div className="relative h-14 w-14 rounded-md overflow-hidden border border-border/60 bg-muted shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <h4 className="font-bold text-xs sm:text-sm tracking-tight text-foreground truncate">
                      {item.name}
                    </h4>
                    {/* Perubahan: Mengambil data .color dan .size yang sudah bersifat flat */}
                    <p className="text-[11px] text-muted-foreground">
                      Warna: <span className="font-medium text-foreground">{item.color}</span> | Ukuran: <span className="font-medium text-foreground">{item.size}</span>
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-light text-muted-foreground">{item.quantity} x {formatIDR(item.price)}</span>
                      <span className="text-xs font-bold text-foreground">{formatIDR(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. LOGISTIK & ALAMAT PENGIRIMAN */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> Informasi Pengiriman
            </h3>
            <div className="text-xs space-y-2 border border-border/40 p-4 rounded-xl bg-background/30 leading-relaxed">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-foreground">{order.shippingAddress.receiverName}</p>
                  <p className="text-muted-foreground font-light">{order.shippingAddress.phone}</p>
                </div>
                <Badge variant="secondary" className="text-[9px] font-normal px-2 py-0.5 bg-muted">
                  {order.shippingAddress.label}
                </Badge>
              </div>
              <p className="text-muted-foreground font-light">
                {order.shippingAddress.fullAddress}, {order.shippingAddress.postalCode}
              </p>
              {order.shippingAddress.notes && (
                <p className="text-[11px] text-amber-600 bg-amber-500/5 dark:bg-amber-500/10 px-2 py-1 rounded border border-amber-500/10 mt-1">
                  Catatan: {order.shippingAddress.notes}
                </p>
              )}
              
              {/* Blok Logistik Pengiriman */}
              <Separator className="my-2 bg-border/40" />
              <div className="flex items-center justify-between pt-1">
                <span className="text-muted-foreground font-light">Metode Pengiriman</span>
                <span className="font-bold text-foreground">{order.shippingMethod.name}</span>
              </div>
              
              {order.shippingInfo?.receiptNumber && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-light">No. Resi Pengiriman ({order.shippingInfo.courierCode.toUpperCase()})</span>
                  <button 
                    onClick={() => copyToClipboard(order.shippingInfo?.receiptNumber || '')}
                    className="font-bold flex items-center gap-1 hover:text-primary transition-colors group text-foreground"
                  >
                    {order.shippingInfo.receiptNumber}
                    <Copy className="h-3 w-3 text-muted-foreground group-hover:text-primary" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 4. RINCIAN PEMBAYARAN */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
              <CreditCard className="h-3.5 w-3.5" /> Ringkasan Pembayaran
            </h3>
            <div className="text-xs space-y-2.5 border border-border/40 p-4 rounded-xl bg-background/30">
              {/* Perubahan: Mengambil subtotal riil dari objek order */}
              <div className="flex items-center justify-between font-light text-muted-foreground">
                <span>Subtotal ({order.items.reduce((acc, item) => acc + item.quantity, 0)} Barang)</span>
                <span>{formatIDR(order.subtotal)}</span>
              </div>
              {/* Perubahan: Mengambil nominal ongkir riil dari objek order */}
              <div className="flex items-center justify-between font-light text-muted-foreground">
                <span>Ongkos Kirim</span>
                <span>{formatIDR(order.shippingCost)}</span>
              </div>
              <div className="flex items-center justify-between font-light text-muted-foreground">
                <span>Metode Pembayaran</span>
                <span className="font-medium text-foreground">{order.paymentMethod}</span>
              </div>
              
              <Separator className="bg-border/40 my-1" />
              {/* Perubahan: Menggunakan total murni yang sudah final */}
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-foreground">Total Pembayaran</span>
                <span className="font-black text-primary tracking-tight text-base">{formatIDR(order.total)}</span>
              </div>
            </div>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
}