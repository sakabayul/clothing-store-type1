/**
 * Product Grid Component
 * Display multiple products in a grid layout
 */

'use client';

import React from 'react';
import { ProductCard } from './ProductCard';
import { LoadingSpinner } from '@/components/ui';
import type { Product } from '@/models';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  error?: Error | null;
  onQuickView?: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, isLoading = false, error, onQuickView }) => {
  if (isLoading) {
    return <LoadingSpinner size="md" />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-semibold">Error loading products</p>
        <p className="text-gray-600 text-sm">{error?.message}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 font-semibold">No products found</p>
        <p className="text-gray-500 text-sm">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
};
