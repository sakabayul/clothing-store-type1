'use client';

import * as React from 'react';
import Link from 'next/link';
import { useCartStore } from '@/stores';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { Badge, Button, Card, CardContent, Separator } from '@/components/ui';

import { CartEmptyState } from './CartEmptyState';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';

export function CartContainer() {
  const { items } = useCartStore();
  
  // Mencegah dehidrasi state / mismatch UI antara Server dan Klien pada Zustand
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="container mx-auto p-8 max-w-7xl animate-pulse bg-muted/10 h-[500px]" />;
  }

  const totalUniqueItems = items.length;

  // Render 1: Jika keranjang kosong
  if (totalUniqueItems === 0) {
    return <CartEmptyState />;
  }

  // Render 2: Struktur Utama Konten Keranjang
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl animate-in fade-in duration-300">
      
      {/* Page Header Title */}
      <header className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
        <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary border border-primary/10">
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="flex items-baseline gap-2">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Keranjang Belanja
          </h1>
          <Badge variant="secondary" className="font-semibold text-muted-foreground px-2 py-0.5">
            {totalUniqueItems} Produk
          </Badge>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Kiri: Daftar Item Keranjang */}
        <section className="lg:col-span-8 space-y-4">
          <Card className="p-0 border border-border bg-card shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="space-y-6">
                {items.map((item, idx) => (
                  <div key={`${item.id}-${item.color}-${item.size}`}>
                    <CartItemRow item={item} />
                    {idx < totalUniqueItems - 1 && (
                      <Separator className="mt-6 bg-border/60" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
            <Link href="/products" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Kembali pilih produk lain
            </Link>
          </Button>
        </section>

        {/* Kanan: Panel Ringkasan Pembayaran */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <CartSummary />
        </aside>

      </div>
    </div>
  );
}