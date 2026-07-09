'use client';

import { useTransition } from 'react';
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
  const [isPending, startTransition] = useTransition();
  const { data: categories = [] } = useFilterCategories();

  // Parsing values langsung dari URL
  const currentSearch = searchParams.get('search') || '';
  const currentSortBy = searchParams.get('sortBy') || 'all';
  const currentGender = searchParams.get('gender') || 'all';
  const currentMinPrice = searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : 0;
  const currentMaxPrice = searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : maxPrice;
  const currentCategories = searchParams.get('categories')?.split(',') || [];
  const currentSizes = searchParams.get('sizes')?.split(',') || [];

  // Mengetahui apakah ada filter yang sedang aktif saat ini
  const hasActiveFilters = 
    currentSearch !== '' || 
    currentSortBy !== 'all' || 
    currentGender !== 'all' || 
    currentMinPrice !== 0 || 
    currentMaxPrice !== maxPrice || 
    currentCategories.length > 0 || 
    currentSizes.length > 0;

  // Handler utama untuk membersihkan seluruh filter
  const handleResetAll = () => {
    if (!hasActiveFilters) return;
    startTransition(() => {
      router.replace('/products', { scroll: false });
    });
  };

  // Utility manipulasi Query Param (dioptimalkan dengan startTransition)
  const updateURL = (key: string, value: string | undefined | null) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');

    if (!value || (Array.isArray(value) && value.length === 0)) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    startTransition(() => {
      router.replace(`/products?${params.toString()}`, { scroll: false });
    });
  };

  const handlePriceCommit = (values: number[]) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    params.set('minPrice', values[0].toString());
    params.set('maxPrice', values[1].toString());
    
    startTransition(() => {
      router.replace(`/products?${params.toString()}`, { scroll: false });
    });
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
    <div className="space-y-4 p-5 bg-card rounded-lg border border-border/60 shadow-sm">
      {/* HEADER PANEL FILTER & TOMBOL RESET ATAS */}
      <div className="flex items-center justify-between gap-4 pb-1">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
          <h2 className="text-sm font-bold tracking-tight text-foreground uppercase">Filter Produk</h2>
        </div>

        {/* Tombol Reset Atas */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!hasActiveFilters || isPending}
          onClick={handleResetAll}
          className="h-7 px-2.5 text-xs !font-semibold hover:text-destructive hover:bg-destructive/10 transition-colors gap-1.5 shrink-0"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </Button>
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
      
      {/* Tombol Reset Bawah (Sebagai Fallback & Keselarasan Kontrol) */}
      <Button
        type="button"
        variant="ghost"
        disabled={!hasActiveFilters || isPending}
        onClick={handleResetAll}
        className="w-full h-9 gap-2 !text-xs !font-bold uppercase tracking-wider hover:text-destructive hover:bg-destructive/10 transition-colors"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Bersihkan Semua Filter
      </Button>
    </div>
  );
}