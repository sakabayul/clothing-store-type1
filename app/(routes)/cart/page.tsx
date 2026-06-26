'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { CartItemRow, CartSummary } from '@/features/cart/components';

export default function CartPage() {
  const { items } = useCartStore();

  // Menghitung total item unik di dalam keranjang
  const totalUniqueItems = items.length;

  // 1. CONDITION RENDER: EMPTY STATE (Keranjang Belanja Kosong)
  if (totalUniqueItems === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
        <div className="flex flex-col items-center justify-center text-center py-16 px-6 border-2 border-dashed border-border rounded-2xl bg-muted/20 gap-5 shadow-sm">
          <div className="p-5 bg-background border border-border/80 rounded-2xl text-muted-foreground shadow-sm">
            <ShoppingBag className="h-10 w-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
              Keranjang Belanja Kosong
            </h1>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Kamu belum menambahkan produk apa pun. Yuk, jelajahi koleksi fashion terbaru kami dan temukan gaya favoritmu!
            </p>
          </div>
          <Button size="lg" asChild className="font-semibold px-6 h-12 !text-primary-foreground transition-transform active:scale-95">
            <Link href="/products" className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              Mulai Belanja
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // 2. MAIN RENDER: CART PAGE CONTENT
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl">
      
      {/* Page Header Title */}
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border/60">
        <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary border border-primary/10">
          <ShoppingCart className="h-5 w-5" />
        </div>
        <div className="flex items-baseline gap-2">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Keranjang Belanja
          </h1>
          <Badge variant="secondary" className="font-semibold text-xs text-muted-foreground bg-muted/80 px-2 py-0.5 rounded-md">
            {totalUniqueItems} Produk
          </Badge>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Kiri: Daftar Item Keranjang (8 Kolom) */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="border border-border bg-card shadow-sm rounded-2xl overflow-hidden">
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

          {/* Akselerasi CTA Kembali Belanja */}
          <Button variant="ghost" size="sm" asChild>
            <Link href="/products" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Kembali pilih produk lain
            </Link>
          </Button>
        </div>

        {/* Kanan: Ringkasan Belanja / Summary Panel (4 Kolom) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <CartSummary />
        </div>

      </div>
    </div>
  );
}