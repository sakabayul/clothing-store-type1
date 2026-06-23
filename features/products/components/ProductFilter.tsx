/**
 * Product Filter Component
 * Sidebar filter for products
 */

'use client';

import React from 'react';
import { Input, Button } from '@/components/ui';
import type { ProductFilterParams } from '@/models';

interface ProductFilterProps {
  filters: ProductFilterParams;
  onFilterChange: (filters: ProductFilterParams) => void;
  categories: Array<{ id: string; name: string; slug: string }>;
  maxPrice?: number;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({ filters, onFilterChange, categories, maxPrice = 500000 }) => {
  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    onFilterChange({
      ...filters,
      [type === 'min' ? 'minPrice' : 'maxPrice']: value,
      page: 1,
    });
  };

  const handleCategoryChange = (categoryId: string) => {
    const newCategories = filters.categories?.includes(categoryId)
      ? filters.categories.filter((id) => id !== categoryId)
      : [...(filters.categories || []), categoryId];

    onFilterChange({
      ...filters,
      categories: newCategories,
      page: 1,
    });
  };

  const handleSizeChange = (size: string) => {
    const newSizes = filters.sizes?.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...(filters.sizes || []), size];

    onFilterChange({
      ...filters,
      sizes: newSizes,
      page: 1,
    });
  };

  const handleSortChange = (sortBy: any) => {
    onFilterChange({
      ...filters,
      sortBy,
      page: 1,
    });
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Search</h3>
        <input
          type="text"
          placeholder="Search products..."
          defaultValue={filters.search || ''}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value, page: 1 })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Sort By</h3>
        <select
          value={filters.sortBy || ''}
          onChange={(e) => handleSortChange(e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All</option>
          <option value="newest">Newest</option>
          <option value="popular">Popular</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
        <div className="space-y-2">
          <div>
            <label className="text-sm text-gray-600">Min Price</label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              step="10000"
              value={filters.minPrice || 0}
              onChange={(e) => handlePriceChange('min', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm text-gray-600">{filters.minPrice ? `Rp${filters.minPrice.toLocaleString('id')}` : 'No Min'}</span>
          </div>
          <div>
            <label className="text-sm text-gray-600">Max Price</label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              step="10000"
              value={filters.maxPrice || maxPrice}
              onChange={(e) => handlePriceChange('max', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm text-gray-600">{filters.maxPrice ? `Rp${filters.maxPrice.toLocaleString('id')}` : `Rp${maxPrice.toLocaleString('id')}`}</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Categories</h3>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories?.includes(cat.slug) || false}
                  onChange={() => handleCategoryChange(cat.slug)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
        <div className="grid grid-cols-2 gap-2">
          {['S', 'M', 'L', 'XL'].map((size) => (
            <button
              key={size}
              onClick={() => handleSizeChange(size)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                filters.sizes?.includes(size)
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <Button
        variant="outline"
        onClick={() =>
          onFilterChange({
            search: '',
            categories: [],
            minPrice: undefined,
            maxPrice: undefined,
            sizes: [],
            sortBy: undefined,
            page: 1,
          })
        }
        className="w-full"
      >
        Reset Filters
      </Button>
    </div>
  );
};
