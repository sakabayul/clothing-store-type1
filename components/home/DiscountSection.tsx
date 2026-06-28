'use client';

import Link from 'next/link';

import { Button } from '@/components/ui';
import { ProductGrid } from '@/features/products/components';
import { Percent, ArrowRight } from 'lucide-react';
import { useTopDiscountProducts } from '@/features/products/hooks/useProducts';

export const DiscountSection = () => {
  const { data : discountSection= [], isLoading } = useTopDiscountProducts(4);
  
  return (
    <section>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        {/* Section Header: UI Kontemporer dengan Akselerasi Tindakan */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-border/60">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-destructive font-semibold text-sm tracking-wider uppercase">
              <Percent className="h-4 w-4 animate-bounce" />
              Penawaran Terbatas
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Sedang Diskon (On Sale)
            </h2>
          </div>

          <Button variant="ghost" size="sm" asChild className="group !text-muted-foreground w-fit">
            <Link href="/products?filter=sale" className="gap-2">
              Lihat Semua Produk
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Product Grid: Responsif & Presisi Operasional */}
        <ProductGrid products={discountSection} isLoading={isLoading} />

      </div>
    </section>
  );
};