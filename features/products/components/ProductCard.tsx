/**
 * Product Card Component
 * Displays individual product in a card format
 */

'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/shared/ui';
import { formatPrice, getDiscountPercentage } from '@/shared/lib/utils';
import { useWishlistStore } from '@/stores';
import type { Product } from '@/models';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { isInWishlist, addItem, removeItem } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);
  const discountPercent = getDiscountPercentage(product.price, product.discountPrice);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeItem(product.id);
    } else {
      addItem(product.id);
    }
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <Card hoverable className="overflow-hidden flex flex-col h-full">
        {/* Product Image */}
        <div className="relative w-full aspect-square bg-gray-200 overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
          {product.discountPrice && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              -{discountPercent}%
            </div>
          )}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-2 left-2 p-2 rounded-full transition-colors ${
              inWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            ♥
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <span className="text-yellow-500 text-sm">★</span>
            <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-auto">
            <span className="font-bold text-lg text-gray-800">{formatPrice(product.discountPrice || product.price)}</span>
            {product.discountPrice && (
              <span className="text-sm text-gray-500 line-through">{formatPrice(product.price)}</span>
            )}
          </div>

          {/* Stock Info */}
          <div className="mt-2 text-xs text-gray-500">
            {product.variants.some((v) => v.stock > 0) ? (
              <span className="text-green-600">Stok Tersedia</span>
            ) : (
              <span className="text-red-600">Stok Habis</span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
};
