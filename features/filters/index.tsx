'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Button, Separator } from '@/components/ui';
import { useFilterCategories } from './hooks/useFilter';

// Import Sub-Komponen yang baru dipecah
import { FilterSearch } from './components/filter-search';
import { FilterSort } from './components/filter-sort';
import { FilterPrice } from './components/filter-price';
import { FilterCategories } from './components/filter-categories';
import { FilterSizes } from './components/filter-sizes';
import { FilterGender } from './components/filter-gender';

export function ProductFilter() {
  const maxPrice = 500000;
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: categories = [] } = useFilterCategories();

  // Parsing values langsung dari URL
  const currentSearch = searchParams.get('search') || '';
  const currentSortBy = searchParams.get('sortBy') || 'all';
  const currentGender = searchParams.get('gender') || 'all';
  const currentMinPrice = searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : 0;
  const currentMaxPrice = searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : maxPrice;
  const currentCategories = searchParams.get('categories')?.split(',') || [];
  const currentSizes = searchParams.get('sizes')?.split(',') || [];

  // Utility manipulasi Query Param
  const updateURL = (key: string, value: string | undefined | null) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');

    if (!value || (Array.isArray(value) && value.length === 0)) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.replace(`/products?${params.toString()}`);
  };

  const handlePriceCommit = (values: number[]) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    params.set('minPrice', values[0].toString());
    params.set('maxPrice', values[1].toString());
    router.replace(`/products?${params.toString()}`);
  };

  const handleCategoryToggle = (categorySlug: string) => {
    const nextCategories = currentCategories.includes(categorySlug)
      ? currentCategories.filter((slug) => slug !== categorySlug)
      : [...currentCategories, categorySlug];
    
    updateURL('categories', nextCategories.length ? nextCategories.join(',') : undefined);
  };

  const handleSizeToggle = (size: string) => {
    const nextSizes = currentSizes.includes(size)
      ? currentSizes.filter((s) => s !== size)
      : [...currentSizes, size];

    updateURL('sizes', nextSizes.length ? nextSizes.join(',') : undefined);
  };

  return (
    <div className="space-y-4 p-5 bg-card rounded-2xl border border-border/60">
      <div className="flex items-center gap-2 pb-1">
        <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-base font-bold tracking-tight text-foreground">Filter Produk</h2>
      </div>

      <Separator className="bg-border/60" />
      <FilterSearch value={currentSearch} onChange={(val) => updateURL('search', val)} />


      <Separator className="bg-border/60" />
      <FilterGender value={currentGender} onChange={(val) => updateURL('gender', val)} />


      <Separator className="bg-border/60" />
      <FilterSort value={currentSortBy} onChange={(val) => updateURL('sortBy', val === 'all' ? undefined : val)} />


      <Separator className="bg-border/60" />
      <FilterPrice minPrice={currentMinPrice} maxPrice={currentMaxPrice} limitMaxPrice={maxPrice} onCommit={handlePriceCommit} />


      {categories.length > 0 && (
        <>
          <Separator className="bg-border/60" />
          <FilterCategories categories={categories} selectedSlugs={currentCategories} onChange={handleCategoryToggle} />
        </>
      )}


      <Separator className="bg-border/60" />
      <FilterSizes selectedSizes={currentSizes} onChange={handleSizeToggle} />


      <Separator className="bg-border/60" />
      <Button
        type="button"
        variant="ghost"
        onClick={() => router.replace('/products')}
        className="w-full h-9 gap-2 !text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Bersihkan Filter
      </Button>
    </div>
  );
};