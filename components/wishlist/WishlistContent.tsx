'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/features/products';
import { useProductsByIds } from '@/hooks/useProducts';
import { useWishlistStore } from '@/stores';
import { Heart, ShoppingBag, HeartOff } from 'lucide-react';
import { WishlistFilter } from './WishlistFilter';

export function WishlistContent() {
  const { items: wishlistIds } = useWishlistStore();
  const { data: allWishlistProducts = [], isLoading } = useProductsByIds(wishlistIds);
  console.log("wishlistIds:", wishlistIds)

  // State filter internal (tidak perlu merusak URL params)
  const [gender, setGender] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const totalItems = wishlistIds.length;

  // 💥 PRO UX TRICK: Proses penyaringan & pengurutan di sisi client instan dengan useMemo
  const filteredAndSortedProducts = useMemo(() => {
    let result = allWishlistProducts.filter((product) => wishlistIds.includes(product.id));

    // 1. Filter Berdasarkan Gender
    if (gender !== 'all') {
      result = result.filter((p) => p.gender?.toLowerCase() === gender.toLowerCase());
    }

    // 2. Sort Berdasarkan Aturan Terpilih
    if (sortBy === 'price_asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [allWishlistProducts, wishlistIds, gender, sortBy]);

  // 1. CONDITION RENDER: EMPTY STATE
  if (totalItems === 0) {
    return (
      <div className="container min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
        <div className="flex flex-col items-center justify-center text-center py-16 px-6 border-2 border-dashed border-border rounded-2xl bg-muted/20 gap-5 shadow-sm">
          <div className="p-5 bg-background border border-border/80 rounded-2xl text-muted-foreground shadow-sm">
            <HeartOff className="h-10 w-10 text-muted-foreground/80" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Wishlist Kamu Kosong</h1>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Belum ada produk yang kamu simpan. Jelajahi katalog toko kami dan ketuk ikon hati pada barang yang kamu incar!
            </p>
          </div>
          <Button size="lg" asChild className="px-6 h-11 bg-primary text-primary-foreground shadow-md shadow-primary/10 transition-all active:scale-95 rounded-xl font-bold text-xs uppercase tracking-wider">
            <Link href="/products" className="gap-2">
              <ShoppingBag className="h-4 w-4" /> Jelajahi Produk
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
        
        {/* SIDEBAR FILTER */}
        <aside className="w-full lg:w-72 flex-shrink-0 lg:sticky lg:top-24">
          <WishlistFilter 
            gender={gender} 
            setGender={setGender} 
            sortBy={sortBy} 
            setSortBy={setSortBy} 
          />
        </aside>

        {/* PRODUCT SECTION */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          <div className="flex items-center gap-3 pb-5 border-b border-border/60">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-destructive/10 text-destructive border border-destructive/10">
              <Heart className="h-5 w-5 fill-current" />
            </div>

            <div className="flex items-baseline gap-2">
              <h1 className="text-xl md:text-3xl font-extrabold tracking-tight text-foreground">Wishlist Saya</h1>
              <Badge variant="secondary" className="font-medium text-xs text-muted-foreground bg-muted/60 rounded-lg">
                {filteredAndSortedProducts.length} Produk Ditampilkan
              </Badge>
            </div>
          </div>

          {/* Product Grid Render */}
          <div className="w-full">
            <ProductGrid 
              products={filteredAndSortedProducts} 
              isLoading={isLoading} 
              lengthSkeletons={4} 
            />
          </div>
        </main>
      </div>
    </div>
  );
}