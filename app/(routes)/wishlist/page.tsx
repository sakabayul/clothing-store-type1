/**
 * Wishlist Page
 * Display user's wishlist items
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { ProductGrid } from '@/features/products/components';
import { useProductsByIds } from '@/hooks';
import { useWishlistStore } from '@/stores';
import { Button } from '@/components/ui';

export default function WishlistPage() {
  const { items: wishlistIds } = useWishlistStore();
  const { data: wishlistProducts = [], isLoading } = useProductsByIds(wishlistIds);

  if (wishlistIds.length === 0) {
    return (
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg mb-4">Your wishlist is empty</p>
          <Link href="/products">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">My Wishlist</h1>
      <p className="text-gray-600 mb-8">{wishlistIds.length} items saved</p>

      <ProductGrid products={wishlistProducts} isLoading={isLoading} />
    </div>
  );
}
