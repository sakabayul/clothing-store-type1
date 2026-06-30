'use client';

import Link from 'next/link';
import { Heart, ShoppingBag, HeartOff } from 'lucide-react';
import { ProductGrid } from '@/features/products';
import { useProductsByIds } from '@/hooks/useProducts';
import { useWishlistStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductFilter } from '@/features/filters';
import { MobileFilter } from '@/components/common/MobileFilter';

export default function WishlistPage() {
  const { items: wishlistIds } = useWishlistStore();
  const { data: wishlistProducts = [], isLoading } = useProductsByIds(wishlistIds);

  const totalItems = wishlistIds.length;

  // 1. CONDITION RENDER: EMPTY STATE (Wishlist Kosong)
  if (totalItems === 0) {
    return (
      <div className="container min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
        <div className="flex flex-col items-center justify-center text-center py-16 px-6 border-2 border-dashed border-border rounded-2xl bg-muted/20 gap-5 shadow-sm">
          <div className="p-5 bg-background border border-border/80 rounded-2xl text-muted-foreground shadow-sm">
            <HeartOff className="h-10 w-10 text-muted-foreground/80" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
              Wishlist Kamu Kosong
            </h1>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Belum ada produk yang kamu simpan. Jelajahi katalog toko kami dan ketuk ikon hati pada barang yang kamu incar!
            </p>
          </div>
          <Button size="lg" asChild className="px-6 h-11 !text-primary-foreground shadow-md shadow-primary/10 transition-transform active:scale-95">
            <Link href="/products" className="gap-2">
              <ShoppingBag className="h-4 w-4" />
              Jelajahi Produk
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // 2. MAIN RENDER: WISHLIST CONTENT PAGE
  return (
    <div className="container min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* 1. FILTER DESKTOP (Tanpa Props State Lagi) */}
        <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24">
          <ProductFilter />
        </aside>

        <main className="flex-1 min-w-0 w-full space-y-6">
          {/* Page Header Title */}
          <div className="flex items-center gap-3 pb-5 border-b border-border/60">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-destructive/10 text-destructive border border-destructive/10">
              <Heart className="h-5 w-5 fill-current" />
            </div>

            <div className="flex items-baseline gap-2">
              <h1 className="text-xl md:text-3xl font-extrabold tracking-tight text-foreground">
                Wishlist Saya
              </h1>
              <Badge variant="secondary" className="font-medium text-xs text-muted-foreground bg-muted/60">
                {totalItems} Produk Tersimpan
              </Badge>
            </div>

            {/* FILTER MOBILE TRIGGER */}
            <MobileFilter />
          </div>

          {/* Product Grid Render */}
          <div className="w-full">
            <ProductGrid products={wishlistProducts} isLoading={isLoading} />
          </div>
        </main>
      </div>
    </div>
  );
}