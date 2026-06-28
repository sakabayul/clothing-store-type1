'use client';

import { Card, CardContent, CardFooter } from '@/components/ui';
import { Skeleton } from '@/components/ui/skeleton';

export function ProductCardSkeleton() {
  return (
    <Card className="pt-0 gap-3 overflow-hidden flex flex-col h-full border border-border/60 bg-card rounded-xl relative select-none">
      
      {/* 1. Image Container Mimic (Rasio aspect-[4/5] yang presisi) */}
      <div className="relative w-full aspect-[4/5] bg-muted overflow-hidden">
        {/* Utama Shimmer untuk Gambar */}
        <Skeleton className="h-full w-full rounded-none" />

        {/* Simulasi Letak Badge (Top Left/Right) */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-start z-10 w-full pr-5">
          {/* Sisi Kiri: Tempat Badge Diskon (Hanya disimulasikan samar) */}
          <Skeleton className="h-6 w-12 rounded-md bg-background/30 dark:bg-muted/20" />
          
          {/* Sisi Kanan: Tempat Lingkaran Wishlist Button */}
          <Skeleton className="h-8 w-8 rounded-full bg-background/40 dark:bg-muted/30 ml-auto" />
        </div>
      </div>

      {/* 2. Product Info Mimic */}
      <CardContent className="px-3.5 flex-1 flex flex-col justify-between">
        <div className="space-y-1 w-full">
          
          {/* Rating & Stock Indicator Line */}
          <div className="flex items-center justify-between w-full">
            {/* Simulasi Rating Bintang & Angka */}
            <div className="flex items-center gap-1">
              <Skeleton className="h-3.5 w-3.5 rounded-sm bg-muted/80" />
              <Skeleton className="h-3 w-6 bg-muted/60" />
            </div>
            {/* Simulasi Teks Status Stok */}
            <Skeleton className="h-3 w-16 bg-muted/60" />
          </div>

          {/* Simulasi Title Bar (Multi-line) */}
          <div className="space-y-1.5 pt-1">
            <Skeleton className="h-4 w-[90%] bg-muted/80" />
            <Skeleton className="h-4 w-[60%] bg-muted/80" />
          </div>

        </div>
      </CardContent>

      {/* 3. Pricing Info Footer Mimic */}
      <CardFooter className="px-3.5 mt-auto flex items-baseline gap-1.5">
        {/* Harga Utama */}
        <Skeleton className="h-5 w-24 bg-muted/90" />
        {/* Harga Coret (Gunakan opasitas tipis) */}
        <Skeleton className="h-3.5 w-14 bg-muted/40" />
      </CardFooter>

    </Card>
  );
}