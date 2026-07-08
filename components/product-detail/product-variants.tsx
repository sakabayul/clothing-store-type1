'use client';

import { useMemo } from 'react';
import { Button } from '@/components/ui';
import type { Product } from '@/models';


interface ProductVariantsProps {
  product: Product;
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
}

export function ProductVariants({
  product,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
}: ProductVariantsProps) {
  
  // 1. Ekstrak daftar warna unik dari array variants (menggunakan nama & hex)
  const uniqueColors = useMemo(() => {
    const colorMap = new Map<string, string>(); // name -> hex
    product.variants.forEach((v) => {
      if (v.color?.name) {
        colorMap.set(v.color.name, v.color.hex);
      }
    });
    return Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex }));
  }, [product.variants]);

  // 2. Ekstrak daftar ukuran unik secara berurutan berdasarkan sizeGuideTable atau urutan entri
  const uniqueSizes = useMemo(() => {
    // Jika ada table size guide, ikuti urutannya agar tampilan S, M, L, XL rapi secara berurutan
    if (product.sizeGuideTable && product.sizeGuideTable.length > 0) {
      return product.sizeGuideTable.map((s) => s.size);
    }
    // Fallback jika data table kosong, ambil set unik dari variants
    const sizeSet = new Set<string>();
    product.variants.forEach((v) => {
      if (v.size) sizeSet.add(v.size);
    });
    return Array.from(sizeSet);
  }, [product.variants, product.sizeGuideTable]);

  return (
    <div className="space-y-6">
      {/* Varian Warna */}
      <div className="space-y-3">
        <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-foreground">
          <span>Pilihan Warna</span>
          <span className="text-muted-foreground normal-case font-medium">{selectedColor}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {uniqueColors.map((color) => {
            const isSelected = selectedColor === color.name;
            return (
              <Button
                key={color.name}
                type="button"
                onClick={() => setSelectedColor(color.name)}
                className={`cursor-pointer relative w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-all p-0 ${
                  isSelected 
                    ? 'border-primary ring-2 ring-primary/30 ring-offset-2 scale-105' 
                    : 'border-border/60 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {isSelected && (
                  <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-background invert" />
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Varian Ukuran */}
      <div className="space-y-3">
        <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-foreground">
          <span>Ukuran Tersedia</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {uniqueSizes.map((size) => {
            // Cocokkan kombinasi warna aktif dengan ukuran iterasi untuk cek stok operasional
            const variant = product.variants.find(
              (v) => v.color.name === selectedColor && v.size === size
            );
            const isAvailable = variant && variant.stock > 0;
            const isSelected = selectedSize === size;

            return (
              <Button
                key={size}
                type="button"
                variant={isSelected ? 'default' : 'outline'}
                disabled={!isAvailable}
                onClick={() => setSelectedSize(size)}
                className={`h-8 px-3 md:h-10 md:px-4 font-bold !text-xs sm:!text-sm transition-all ${
                  !isSelected && isAvailable && 'border-border bg-card text-foreground hover:bg-accent'
                } ${!isAvailable && 'opacity-40 cursor-not-allowed line-through'}`}
              >
                {size}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}