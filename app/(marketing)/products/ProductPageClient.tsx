'use client';

import { ProductGrid } from '@/features/products';
import { useDebounce } from '@/hooks/useDebounce';
import { MobileFilter } from '@/features/filters/components/MobileFilter';
import { Badge, Button } from '@/components/ui';
import { ProductFilter } from '@/features/filters';
import { useSearchParams } from 'next/navigation';
import { useMemo, Suspense } from 'react';
import { useProductsInfinite } from '@/hooks/useProducts';
import type { ProductFilterParams } from '@/models';
import { PackageOpen, AlertCircle, Sparkles } from 'lucide-react';

function ProductPageClientInner() {
  const searchParams = useSearchParams();

  // Membaca seluruh nilai dari URL secara real-time untuk dialirkan ke server backend API
  const activeFilters = useMemo<ProductFilterParams>(() => {
    return {
      search: searchParams.get('search') || undefined,
      gender: searchParams.get('gender') || 'all',
      categories: searchParams.get('categories')?.split(',') || [],
      sizes: searchParams.get('sizes')?.split(',') || [],
      minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
      sortBy: (searchParams.get('sortBy') as ProductFilterParams["sortBy"]) || undefined,
    };
  }, [searchParams]);

  // Memberikan jeda anti-spam requests ke database backend saat user menggeser slider harga
  const debouncedFilters = useDebounce(activeFilters, 1000);

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useProductsInfinite(debouncedFilters);

  const products = useMemo(() => {
    return data?.pages.flatMap(page => page.data) ?? [];
  }, [data]);

  const hasProducts = products.length > 0;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* 1. FILTER DESKTOP (Tanpa Props State Lagi) */}
        <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24">
          <ProductFilter />
        </aside>

        {/* 2. MAIN APP CONTENT AREA */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          {/* Page Header Title */}
          <div className="flex items-center gap-3 pb-5 border-b border-border/60">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary border border-destructive/10">
              <Sparkles className="h-5 w-5 fill-current" />
            </div>

            <div className="flex items-baseline gap-2">
              <h1 className="text-xl md:text-3xl font-extrabold tracking-tight text-foreground">
                {activeFilters.search ? `Hasil Pencarian: "${activeFilters.search}"` : 'Semua Produk'}
              </h1>
              <Badge variant="secondary" className="font-medium text-xs text-muted-foreground bg-muted/60">
                {hasProducts ? `${products.length} Produk ditampilkan` : '0 Produk ditemukan'}
              </Badge>
            </div>

            {/* FILTER MOBILE TRIGGER */}
            <MobileFilter />
          </div>

          {/* RENDER GRID DATA */}
          {error ? (
            <div className="flex flex-col items-center justify-center text-center py-16 border border-dashed border-destructive/30 rounded-2xl bg-destructive/5 gap-3">
              <AlertCircle className="h-10 w-10 text-destructive animate-pulse" />
              <h3 className="font-bold text-foreground text-sm">Gagal Memuat Produk</h3>
              <p className="text-xs text-muted-foreground max-w-xs">Terjadi gangguan jaringan, silakan coba beberapa saat lagi.</p>
            </div>
          ) : !isLoading && !hasProducts ? (
            <div className="flex flex-col items-center justify-center text-center py-20 border border-dashed border-border rounded-2xl bg-muted/20 gap-4">
              <div className="p-4 bg-muted rounded-full text-muted-foreground/60">
                <PackageOpen className="h-10 w-10" />
              </div>
              <h3 className="font-bold text-foreground text-base">Produk Tidak Ditemukan</h3>
            </div>
          ) : (
            <ProductGrid products={products} isLoading={isLoading} lengthSkeletons={8} />
          )}

          {/* LOAD MORE BUTTON */}
          {hasNextPage && (
            <div className="mt-12 flex justify-center pt-4">
              <Button
                variant="outline"
                size="lg"
                className="font-semibold px-8 h-11 shadow-sm !text-sm"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? "Loading..." : "Muat Lebih Banyak"}
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export function ProductPageClient() {
  return (
    <Suspense fallback={
      <div className="w-full flex justify-center py-12 text-sm text-muted-foreground animate-pulse">
        Memuat informasi...
      </div>
    }>
      <ProductPageClientInner />
    </Suspense>
  );
}