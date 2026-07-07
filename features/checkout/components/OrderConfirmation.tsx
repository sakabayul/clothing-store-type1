'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, Calendar, Hash, Wallet, AlertTriangle, 
  Copy, Check, ShoppingBag, Home, Truck, MapPin, Receipt 
} from 'lucide-react';
import {
  Alert, AlertDescription, AlertTitle, Badge, Button,
  Card, CardContent, CardHeader, CardTitle, Separator,
} from '@/components/ui';
import { useCheckoutStore } from '@/stores';
import { formatPrice, formatDate } from '@/utils';

export const OrderConfirmation: React.FC = () => {
  const { order } = useCheckoutStore();
  const [copied, setCopied] = useState(false);

  // UX Operasional: Simulasi fitur copy kode VA atau instruksi pembayaran
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 1. CONDITION RENDER: ERROR STATE (Pesanan Tidak Ditemukan)
  if (!order) {
    return (
      <div className="container mx-auto max-w-md py-16 px-4 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 text-destructive border border-destructive/20 mb-4">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-1">Pesanan Tidak Ditemukan</h2>
        <p className="text-sm text-muted-foreground mb-6">ID Invoice salah atau sesi checkout Anda telah kedaluwarsa.</p>
        <Button asChild variant="outline" className="w-full rounded-xl">
          <Link href="/">Kembali ke Beranda</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 space-y-6 bg-background text-foreground">
      
      {/* 2. SUCCESS HEADER MOTIVATION */}
      <div className="text-center py-4 space-y-3">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 rounded-full border border-emerald-500/20 shadow-sm animate-bounce">
          <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Pesanan Berhasil Dibuat!
          </h1>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto font-light">
            Terima kasih atas kepercayaan Anda belanja bersama kami.
          </p>
        </div>
      </div>

      {/* 3. CORE METADATA INVOICE CARD */}
      <Card className="border border-border bg-card/60 shadow-sm rounded-2xl overflow-hidden">
        <CardContent className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-muted-foreground flex items-center gap-1">
              <Hash className="h-3 w-3" /> No. Invoice
            </span>
            <p className="font-bold text-foreground text-sm tracking-tight truncate" title={order.invoiceNumber}>
              {order.invoiceNumber}
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Tanggal
            </span>
            <p className="font-semibold text-foreground text-sm">
              {formatDate(order.createdAt)}
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-muted-foreground flex items-center gap-1">
              <Wallet className="h-3 w-3" /> Status
            </span>
            <div>
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-bold px-2 py-0 rounded-md">
                {order.status}
              </Badge>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-muted-foreground flex items-center gap-1">
              <Receipt className="h-3 w-3" /> Total Tagihan
            </span>
            <p className="font-extrabold text-sm tracking-tight text-primary">
              {formatPrice(order.total)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 4. PAYMENT INSTRUCTIONS BLOCK (VA / QRIS) */}
      {order.paymentInstruction && (
        <Alert className="border-amber-500/20 bg-amber-500/10 text-amber-800 dark:text-amber-500 rounded-2xl p-5 shadow-sm">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500" />
          <AlertTitle className="font-bold text-sm tracking-tight mb-2">
            Instruksi Pembayaran {order.paymentMethod}
          </AlertTitle>
          <AlertDescription className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-background/60 p-3 rounded-xl border border-amber-500/10 mt-1">
              <code className="text-sm font-mono font-bold tracking-tight text-foreground break-all">
                {order.paymentInstruction}
              </code>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleCopyCode(order.paymentInstruction!)}
                className="h-8 gap-1.5 text-xs font-semibold border-amber-500/20 hover:bg-amber-500/10 shrink-0 text-amber-700 dark:text-amber-500 rounded-lg self-end sm:self-center"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" /> Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Salin Info
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs text-amber-700/90 font-medium">
              *Harap selesaikan pembayaran segera agar pesanan Anda dapat langsung kami kemas dan serahkan ke kurir.
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* 5. ORDER SUMMARY & DETAILS CONTAINER */}
      <Card className="border border-border bg-card shadow-sm rounded-2xl">
        <CardHeader className="p-6 pb-4 border-b border-border">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <Receipt className="h-4 w-4 text-muted-foreground" />
            Rincian Pembelian
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          
          {/* List Items Ordered Section */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Barang yang Dipesan</h3>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start text-sm">
                  <div className="space-y-0.5">
                    <p className="font-bold text-foreground tracking-tight leading-tight">{item.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                      <span className="capitalize">Warna: {item.color}</span>
                      <span>•</span>
                      <span>Ukuran: {item.size}</span>
                      <span>•</span>
                      <span>{item.quantity}x</span>
                    </div>
                  </div>
                  {/* Perubahan: Langsung mengalikan harga bersih karena data item sudah flat di order format baru */}
                  <span className="font-semibold text-foreground shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Separator className="bg-border/60" />

          {/* Perubahan: Menyesuaikan properti ke sub-objek 'shippingAddress' baru */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Alamat Pengiriman
            </h3>
            <div className="text-sm space-y-0.5 font-light text-muted-foreground">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-foreground">{order.shippingAddress.receiverName}</span>
                <Badge variant="outline" className="text-[10px] font-bold px-1.5 py-0 uppercase bg-muted/50 rounded-md">
                  {order.shippingAddress.label}
                </Badge>
              </div>
              <p className="leading-relaxed text-foreground/90">{order.shippingAddress.fullAddress}</p>
              <p className="text-xs">
                Kode Pos: <span className="font-medium text-foreground">{order.shippingAddress.postalCode}</span>
              </p>
              <p className="text-xs text-muted-foreground/70 font-mono mt-0.5">
                Reg-ID: {order.shippingAddress.provinceId}.{order.shippingAddress.cityId}.{order.shippingAddress.districtId}.{order.shippingAddress.subdistrictId}
              </p>
              {order.shippingAddress.notes && (
                <p className="text-xs mt-1.5 bg-muted/40 p-2 rounded-lg border border-border/40 text-foreground italic font-mono">
                  Catatan: &quot;{order.shippingAddress.notes}&quot;
                </p>
              )}
              <p className="text-xs pt-1 font-semibold text-foreground">No. Telepon: {order.shippingAddress.phone}</p>
            </div>
          </div>

          <Separator className="bg-border/60" />

          {/* Shipping Logistics & Cost Breakdown Section */}
          <div className="space-y-2 text-sm pt-1">
            <div className="flex justify-between items-center text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Truck className="h-4 w-4" /> Logistik Pengiriman ({order.shippingMethod.name})
              </span>
              <span className="font-medium text-foreground">{formatPrice(order.shippingCost)}</span>
            </div>
            
            <Separator className="bg-border/40 my-2" />
            
            <div className="flex justify-between items-baseline pt-1">
              <span className="font-bold text-foreground">Total Keseluruhan</span>
              <span className="text-xl font-extrabold text-foreground tracking-tight">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>

        </CardContent>
      </Card>

      {/* 6. CALL TO ACTION BUTTON BAR */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button variant="outline" size="lg" asChild className="w-full sm:flex-1 h-11 rounded-xl">
          <Link href="/" className="flex items-center justify-center gap-2">
            <Home className="h-4 w-4" /> Kembali ke Beranda
          </Link>
        </Button>
        <Button size="lg" className="w-full sm:flex-1 h-11" asChild>
          <Link href="/products" className="flex items-center justify-center gap-2">
            <ShoppingBag className="h-4 w-4" /> Lanjut Belanja Lagi
          </Link>
        </Button>
      </div>

    </div>
  );
};