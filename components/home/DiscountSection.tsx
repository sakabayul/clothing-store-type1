'use client';

import Link from 'next/link';

import { Button } from '@/components/ui';
import { ProductGrid } from '@/features/products';
import { Percent, ArrowRight } from 'lucide-react';
import { useTopDiscountProducts } from '@/hooks';

export const DiscountSection = () => {
  const { data: discountSection = [], isLoading } = useTopDiscountProducts(4);

  return (
    <section>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        {/* Section Header: UI Kontemporer dengan Akselerasi Tindakan */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-destructive font-semibold text-sm tracking-wider uppercase">
              <Percent className="h-4 w-4 animate-bounce" />
              Penawaran Terbatas
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Sedang Diskon (On Sale)</h2>
          </div>

          <Button
            variant="ghost"
            size="sm"
            asChild
            className="font-bold group text-xs uppercase tracking-wider self-start sm:self-auto hover:bg-primary/5 transition-colors px-3 -ml-2 sm:ml-0"
          >
            <Link href="/products" className="flex items-center gap-1.5">
              Lihat Semua
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>

        {/* Product Grid: Responsif & Presisi Operasional */}
        <ProductGrid products={discountSection} isLoading={isLoading} />
      </div>
    </section>
  );
};
