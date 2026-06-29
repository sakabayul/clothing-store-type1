'use client';

import Image from 'next/image';

import { Badge } from '@/components/ui';
import { useState } from 'react';
import type { Product } from '@/models';
import { getDiscountPercentage } from '@/utils';

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const discountPercent = getDiscountPercentage(product.price, product.discountPrice);

  return (
    <div className="lg:col-span-5 space-y-4">
      {/* Frame Gambar Utama */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-border bg-muted/40 group shadow-sm">
        <Image
          src={product.images[activeImageIndex]}
          alt={product.name}
          fill
          priority={activeImageIndex === 0}
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.discountPrice && (
          <Badge variant="destructive" className="absolute top-4 left-4 font-bold px-2.5 py-1 text-sm shadow-md rounded-lg animate-pulse">
            Potongan {discountPercent}%
          </Badge>
        )}
      </div>

      {/* Galeri Thumbnail Bar */}
      {product.images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              className={`cursor-pointer relative aspect-square rounded-xl overflow-hidden bg-muted/40 border-2 transition-all p-0 ${
                activeImageIndex === idx 
                  ? 'border-primary ring-2 ring-primary/20 ring-offset-1' 
                  : 'border-border/60 hover:border-muted-foreground/30'
              }`}
            >
              <Image
                src={img}
                alt={`${product.name} thumbnail ${idx + 1}`}
                width={400}
                height={400}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}