'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/features/products';
import { useProductsLimit } from '@/hooks/useProducts';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const ProductsSection = () => {
  const { data: products = [], isLoading } = useProductsLimit(8);

  return (
    <section className="mb-20">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
          
          {/* Header Section Container */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-border/60">
            
            {/* Kiri: Judul dan Badge Informasi */}
            <div className="space-y-1.5 text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="h-3 w-3" />
                Koleksi Terbaru 2026
              </div>
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                  Koleksi Produk Terbaru
                </h2>
                <span className="text-xs text-muted-foreground font-normal hidden sm:inline">
                  ({products.length} item ditemukan)
                </span>
              </div>
            </div>

            {/* Kanan: Tombol Akselerasi / CTA */}
            <Button variant="outline" size="sm" asChild className="h-9 w-fit">
              <Link href="/products" className="gap-2">
                Lihat Semua
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </Link>
            </Button>

          </div>

          {/* Product Grid Renderer */}
          <ProductGrid products={products} isLoading={isLoading} lengthSkeletons={8} />
        </div>
      </section>
  );
};