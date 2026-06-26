'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CreditCard, ShieldCheck, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/utils';
import { useCartStore, useCheckoutStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export const CartSummary: React.FC = () => {
  const { subtotal, discount, total, items } = useCartStore();
  const isEmpty = items.length === 0;
  const { setStep } = useCheckoutStore();

  // UX Operasional: Fungsi handler untuk mereset stepper checkout ke langkah awal
  const handleCheckoutInitiation = () => {
    setStep('address');
  };

  return (
    <Card className="border border-border bg-card shadow-sm rounded-2xl overflow-hidden sticky top-24 w-full">
      <CardHeader className="pb-4 bg-muted/20">
        <CardTitle className="text-base font-bold tracking-tight text-foreground flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-muted-foreground" />
          Ringkasan Pesanan
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        {/* Rincian Komponen Biaya */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span>Subtotal Produk</span>
            <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
          </div>
          
          {discount > 0 && (
            <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-500 bg-emerald-500/10 px-2.5 py-1.5 rounded-lg border border-emerald-500/10">
              <div className="flex items-center gap-1.5">
                <span>Potongan Diskon</span>
                <Badge variant="secondary" className="bg-emerald-500 text-white hover:bg-emerald-500 text-[10px] px-1.5 py-0">
                  PROMO
                </Badge>
              </div>
              <span className="font-bold">-{formatPrice(discount)}</span>
            </div>
          )}
          
          <div className="flex justify-between items-start text-muted-foreground py-0.5">
            <div className="flex flex-col">
              <span>Biaya Pengiriman</span>
              <span className="text-[11px] text-muted-foreground/80 normal-case font-light">Dihitung saat checkout</span>
            </div>
            <span className="text-xs italic text-muted-foreground/70 bg-muted px-2 py-0.5 rounded border border-border/40">
              Nanti
            </span>
          </div>
        </div>

        <Separator className="bg-border/60 my-2" />

        {/* Total Akhir */}
        <div className="flex justify-between items-baseline pt-2">
          <span className="text-sm font-bold text-foreground">Total Pembayaran</span>
          <div className="text-right">
            <span className="text-2xl font-extrabold tracking-tight text-foreground">
              {formatPrice(total)}
            </span>
            <p className="text-[10px] text-muted-foreground font-light pt-0.5">Sudah termasuk PPN jika berlaku</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex flex-col gap-3">
        <Button 
          size="lg" 
          disabled={isEmpty} 
          asChild={!isEmpty}
          onClick={!isEmpty ? handleCheckoutInitiation : undefined}
          className="w-full group font-bold h-12 !text-primary-foreground shadow-md shadow-primary/10 transition-all duration-200"
        >
          {isEmpty ? (
            <span>Keranjang Kosong</span>
          ) : (
            /* Solusi: Tambahkan text-primary-foreground atau text-current di sini */
            <Link href="/checkout">
              Lanjut ke Pembayaran
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          )}
        </Button>

        {/* Tombol Sekunder Belanja Kembali */}
        <Button 
          variant="outline" 
          size="sm"
          asChild 
          className="w-full h-10 text-xs font-semibold"
        >
          <Link href="/products" className="gap-2">
            <ShoppingBag className="h-3.5 w-3.5" />
            Kembali Pilih Produk
          </Link>
        </Button>

        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-1.5 pt-3 w-full text-[11px] text-muted-foreground/80 border-t border-border/40 mt-1">
          <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>Pembayaran Aman & Enkripsi Terproteksi</span>
        </div>
      </CardFooter>
    </Card>
  );
};