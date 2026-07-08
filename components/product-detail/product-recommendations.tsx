'use client';

import Link from 'next/link';
import { ArrowRight, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui';
import { ProductGrid } from '@/features/products';
import type { Product } from '@/models';

interface ProductRecommendationsProps {
  products: Product[];
}

export function ProductRecommendations({ products }: ProductRecommendationsProps) {
  // Guard clause jika tidak ada produk rekomendasi untuk menghindari space kosong yang aneh
  if (!products || products.length === 0) return null;

  return (
    <section
      className="w-full mt-16 border-t border-border/60 pt-12 space-y-6"
      aria-labelledby="recommendations-heading"
    >
      {/* JUDUL BAR - RESPONSIF & DIOPTIMALKAN UNTUK MOBILE/DESKTOP */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-2">
        <div className="space-y-1.5 max-w-2xl">
          {/* Label Atas / Kategori Visualisasi */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <ThumbsUp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </div>
            <h2
              id="recommendations-heading"
              className="text-lg sm:text-xl font-black tracking-tight text-foreground uppercase"
            >
              Rekomendasi Untuk Anda
            </h2>
          </div>

          {/* Deskripsi Sub-judul */}
          <p className="text-xs sm:text-sm text-foreground leading-relaxed pl-1">
            Berdasarkan produk serupa yang sedang Anda lihat saat ini.
          </p>
        </div>

        {/* Tombol Navigasi Aksi */}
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

      {/* Grid List Produk */}
      <ProductGrid products={products} />
    </section>
  );
}
