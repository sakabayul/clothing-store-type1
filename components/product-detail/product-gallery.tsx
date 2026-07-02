'use client';

import Image from 'next/image';

import type { Product } from '@/models';
import { useState, useEffect } from 'react';
import { getDiscountPercentage } from '@/utils';
import { Badge, Button, Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui';

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const discountPercent = getDiscountPercentage(product.price, product.discountPrice);

  // Dengarkan perubahan slide dari komponen Carousel Shadcn
  useEffect(() => {
    if (!api) return;

    api.on('select', () => {
      setActiveImageIndex(api.selectedScrollSnap());
    });
  }, [api]);

  // Fungsi saat thumbnail diklik untuk geser carousel
  const handleThumbnailClick = (index: number) => {
    setActiveImageIndex(index);
    api?.scrollTo(index);
  };

  return (
    <div className="lg:col-span-5 space-y-4">
      {/* Frame Gambar Utama Menggunakan Shadcn Carousel */}
      <div className="relative w-full rounded-xl border border-border bg-muted/40 shadow-sm group overflow-hidden">
        
        <Carousel setApi={setApi} opts={{ loop: true }} className="w-full h-full">
          <CarouselContent>
            {product.images.map((img, idx) => (
              <CarouselItem key={idx} className="relative aspect-square w-full">
                <Image
                  src={img}
                  alt={`${product.name} - ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Badge Diskon Tetap Melayang di Atas Carousel */}
        {product.discountPrice && (
          <Badge variant="destructive" className="absolute top-4 left-4 z-10 font-bold px-2.5 py-1 text-sm shadow-md rounded-lg">
            Potongan {discountPercent}%
          </Badge>
        )}
      </div>

      {/* Galeri Thumbnail Bar */}
      {product.images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((img, idx) => (
            <Button
              key={idx}
              type="button"
              onClick={() => handleThumbnailClick(idx)}
              className={`h-25 w-25 relative aspect-square rounded-xl overflow-hidden bg-muted/40 border-2 transition-all p-0 ${
                activeImageIndex === idx 
                  ? 'border-primary ring-2 ring-primary/20 ring-offset-1 scale-95 shadow-inner' 
                  : 'border-border/60 hover:border-muted-foreground/30 hover:scale-[1.02]'
              }`}
            >
              <Image
                src={img}
                alt={`${product.name} thumbnail ${idx + 1}`}
                width={150}
                height={150}
                className="object-cover w-full h-full"
              />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}