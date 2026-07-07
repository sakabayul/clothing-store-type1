'use client';

import type { Product } from '@/models';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './skeleton/ProductCardSkeleton';


interface ProductGridProps {
  products: Product[];
  lengthSkeletons?: number;
  isLoading?: boolean;
  error?: Error | null;
  onQuickView?: (product: Product) => void;
}

export function ProductGrid ({ products, lengthSkeletons = 4, isLoading = false, error, onQuickView }: ProductGridProps) {
  const skeletons = Array.from({ length: lengthSkeletons });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {isLoading
          ? skeletons.map((_, index) => <ProductCardSkeleton key={index} />)
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    );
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
