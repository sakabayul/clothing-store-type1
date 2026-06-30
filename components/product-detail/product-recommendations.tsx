'use client';

import Link from 'next/link';

import { Button } from '@/components/ui';
import { ArrowRight, ThumbsUp } from 'lucide-react';
import { ProductGrid } from '@/features/products';
import type { Product } from '@/models';

interface ProductRecommendationsProps {
  products: Product[];
}

export function ProductRecommendations({ products }: ProductRecommendationsProps) {
  console.log("products",products)
  return (
    <div className="w-full mt-16 border-t border-border/60 pt-12 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className='flex flex-row items-center gap-2'>
            <ThumbsUp className="h-5 w-5 text-foreground" />
            <h2 className="text-xl font-bold tracking-tight text-foreground uppercase sm:text-2xl">
              Rekomendasi Untuk Anda
            </h2>
          </div>
          
          <p className="text-xs sm:text-sm">
            Berdasarkan produk serupa yang sedang Anda lihat saat ini
          </p>
        </div>
        
        <Button variant="ghost" size="sm" asChild className="text-primary font-bold group text-xs uppercase tracking-wider">
          <Link href="/products" className="flex items-center gap-1">
            Lihat Semua
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}