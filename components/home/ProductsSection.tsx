'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/features/products';
import { useProductsLimit } from '@/hooks';
import { ArrowRight, Sparkles } from 'lucide-react';

export const ProductsSection = () => {
  const { data: products = [], isLoading } = useProductsLimit(8);

  return (
    <section className="mb-20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        {/* Header Section Container */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-border">
          {/* Kiri: Judul dan Badge Informasi */}
          <div className="space-y-1.5 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              <Sparkles className="h-3 w-3" />
              Koleksi Terbaru 2026
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Koleksi Produk Terbaru</h2>
            </div>
          </div>

          {/* Kanan: Tombol Akselerasi / CTA */}
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="font-bold group text-xs uppercase tracking-wider self-start sm:self-auto hover:bg-primary/5 transition-colors px-3 -ml-2 sm:ml-0"
          >
            <Link href="/products" className="flex items-center gap-1.5">
              Lihat Semua Produk
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>

        {/* Product Grid Renderer */}
        <ProductGrid products={products} isLoading={isLoading} lengthSkeletons={8} />
      </div>
    </section>
  );
};
