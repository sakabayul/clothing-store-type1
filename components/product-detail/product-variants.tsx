'use client';

import { Button } from '@/components/ui';
import { SizeVariant, Product } from '@/models';

interface ProductVariantsProps {
  product: Product;
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  selectedSize: string;
  setSelectedSize: (size: SizeVariant["size"]) => void;
}

export function ProductVariants({
  product,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
}: ProductVariantsProps) {
  return (
    <div className="space-y-6">
      {/* Varian Warna */}
      <div className="space-y-3">
        <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-foreground">
          <span>Pilihan Warna</span>
          <span className="text-muted-foreground normal-case font-medium">{selectedColor}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {product.colors.map((color) => {
            const isSelected = selectedColor === color.color;
            return (
              <button
                key={color.color}
                type="button"
                onClick={() => setSelectedColor(color.color)}
                className={`cursor-pointer relative w-8 h-8 rounded-full border-2 transition-all p-0 ${
                  isSelected 
                    ? 'border-primary ring-2 ring-primary/30 ring-offset-2 scale-105' 
                    : 'border-border/60 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.color}
              >
                {isSelected && (
                  <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-background invert" />
                )}
              </button>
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
          {product.sizes.map((size) => {
            const variant = product.variants.find((v) => v.color === selectedColor && v.size === size.size);
            const isAvailable = variant && variant.stock > 0;
            const isSelected = selectedSize === size.size;

            return (
              <Button
                key={size.size}
                type="button"
                variant={isSelected ? 'default' : 'outline'}
                disabled={!isAvailable}
                onClick={() => setSelectedSize(size.size)}
                className={`h-10 px-4 font-bold text-xs rounded-lg transition-all ${
                  !isSelected && isAvailable && 'border-border bg-card text-foreground hover:bg-accent'
                } ${!isAvailable && 'opacity-40 cursor-not-allowed line-through'}`}
              >
                {size.size}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}