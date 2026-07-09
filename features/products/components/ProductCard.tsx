'use client';

import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

import type { Product } from '@/models';
import { Heart, Star, Eye } from 'lucide-react';
import { useWishlistStore } from '@/stores';
import { formatPrice, getDiscountPercentage } from '@/utils';
import { Badge, Button, Card, CardContent, CardFooter } from '@/components/ui';
import { useHydrated } from '@/hooks/use-hydrated';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const mounted = useHydrated();
  const { addItem, removeItem } = useWishlistStore();

  const items = useWishlistStore(state => state.items);
  const inWishlist = items.includes(product.id);
  
  const discountPercent = getDiscountPercentage(product.price, product.discountPrice);
  const isAvailable = product.variants.some((v) => v.stock > 0);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault(); // Mencegah navigasi Link utama
    if (inWishlist) {
      removeItem(product.id);
    } else {
      addItem(product.id);
    }
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Mencegah navigasi Link utama
    if (onQuickView) onQuickView(product);
  };

  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <Card className="pt-0 gap-3 overflow-hidden flex flex-col h-full border border-border transition-all duration-300 hover:shadow-md hover:border-muted-foreground/30 relative">
        
        {/* Product Image Container */}
        <div className="relative w-full aspect-[4/5] bg-muted overflow-hidden">
          <Image
            src={product.images[0] || "/TidakAdaGambar.png"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badges Layout (Top Left/Right) */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-start z-10 pointer-events-none">
            {/* Discount Badge */}
            {product.discountPrice && (
              <Badge variant="destructive" className="font-bold text-[14px] px-3 py-4 shadow-sm pointer-events-auto">
                -{discountPercent}%
              </Badge>
            )}
            <div className="flex flex-col gap-2 ml-auto">
              {/* Wishlist Button */}
              <Button
                variant="secondary"
                size="icon"
                onClick={handleWishlistToggle}
                className={`h-8 w-8 rounded-full shadow-sm border border-border/40 transition-transform duration-200 active:scale-95 pointer-events-auto ${
                  mounted && inWishlist 
                    ? 'bg-background text-destructive hover:bg-background hover:text-destructive' 
                    : 'bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-foreground'
                }`}
              >
                <Heart className={`h-4 w-4 ${mounted && inWishlist ? 'fill-current' : ''}`} />
                <span className="sr-only">Add to wishlist</span>
              </Button>
            </div>
          </div>

          {/* Quick View Button Overlay (Desktop Only Interaction) */}
          {onQuickView && (
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex items-center justify-center">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleQuickViewClick}
                className="shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 font-medium gap-1.5 h-9 px-4 bg-background/95 backdrop-blur-sm"
              >
                <Eye className="h-4 w-4" />
                Quick View
              </Button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <CardContent className="px-3.5 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            {/* Rating & Stock */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-semibold text-foreground">{product.rating.toFixed(1)}</span>
              </div>
              <span className={`text-[11px] font-medium tracking-wide ${isAvailable ? 'text-emerald-600' : 'text-destructive'}`}>
                {isAvailable ? 'Stok Tersedia' : 'Stok Habis'}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight pt-0.5">
              {product.name}
            </h3>
          </div>
        </CardContent>

        {/* Pricing Info Footer */}
        <CardFooter className="px-3.5 mt-auto flex flex-wrap items-baseline gap-1.5">
          <span className="font-bold text-base text-foreground tracking-tight">
            {formatPrice(product.discountPrice || product.price)}
          </span>
          {product.discountPrice && (
            <span className="text-xs text-muted-foreground line-through decoration-muted-foreground/60">
              {formatPrice(product.price)}
            </span>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
};