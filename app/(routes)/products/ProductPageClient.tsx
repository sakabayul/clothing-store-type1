'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductGrid, ProductFilter } from '@/features/products/components';
import { useProducts, useCategories } from '@/hooks';
import type { ProductFilterParams } from '@/models';

export function ProductPageClient() {
  const searchParams = useSearchParams();
  const { data: categories = [] } = useCategories();

  const [filters, setFilters] = useState<ProductFilterParams>({
    search: searchParams.get('search') || undefined,
    categories: searchParams.get('categories')?.split(',') || [],
    minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
    maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
    sortBy: (searchParams.get('sortBy') as ProductFilterParams["sortBy"]) || undefined,
    page: 1,
    limit: 12,
  });

  const { data: products = [], isLoading, error } = useProducts(filters);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.categories?.length) params.set('categories', filters.categories.join(','));
    if (filters.minPrice) params.set('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice.toString());
    if (filters.sortBy) params.set('sortBy', filters.sortBy);

    const url = `/products?${params.toString()}`;
    window.history.replaceState({}, '', url);
  }, [filters]);

  return (
    <div className="flex gap-8">
      <aside className="w-full md:w-64 flex-shrink-0">
        <ProductFilter
          filters={filters}
          onFilterChange={setFilters}
          categories={categories}
          maxPrice={500000}
        />
      </aside>

      <main className="flex-1 min-w-0">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            {filters.search ? `Search: "${filters.search}"` : 'All Products'}
          </h1>
          <p className="text-gray-600 mt-1">
            {products.length > 0 ? `Showing ${products.length} products` : 'No products found'}
          </p>
        </div>

        <ProductGrid products={products} isLoading={isLoading} error={error} />

        {products.length === 12 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setFilters({ ...filters, page: (filters.page || 1) + 1 })}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-semibold"
            >
              Load More
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
