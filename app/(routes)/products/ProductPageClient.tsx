'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, PackageOpen, AlertCircle } from 'lucide-react';
import { ProductGrid } from '@/features/products/components';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useProductsInfinite } from '@/features/products/hooks/useProducts';
import { useDebounce } from '@/hooks/useDebounce';
import type { ProductFilterParams } from '@/models';
import { ProductFilter } from '@/features/filters';

export function ProductPageClient() {
  const searchParams = useSearchParams();

  // Membaca seluruh nilai dari URL secara real-time untuk dialirkan ke server backend API
  const activeFilters = useMemo<ProductFilterParams>(() => {
    return {
      search: searchParams.get('search') || undefined,
      categories: searchParams.get('categories')?.split(',') || [],
      sizes: searchParams.get('sizes')?.split(',') || [],
      minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
      sortBy: (searchParams.get('sortBy') as ProductFilterParams["sortBy"]) || undefined,
      page: searchParams.get('page') ? parseInt(searchParams.get('page')!) : 1,
      limit: 12,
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
                {activeFilters.search ? `Hasil Pencarian: "${activeFilters.search}"` : 'Semua Produk'}
              </h1>
              <div className="flex items-center gap-2 pt-0.5">
                {isLoading ? (
                  <Skeleton className="h-5 w-28 bg-muted" />
                ) : (
                  <Badge variant="secondary" className="font-medium text-xs text-muted-foreground bg-muted/60">
                    {hasProducts ? `${products.length} Produk ditampilkan` : '0 Produk ditemukan'}
                  </Badge>
                )}
              </div>
            </div>

            {/* FILTER MOBILE TRIGGER */}
            <div className="lg:hidden flex items-center w-full sm:w-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto gap-2 font-medium h-10 border-border bg-card">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    Filter & Urutkan
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[360px] overflow-y-auto bg-background p-0 pt-4">
                  <SheetHeader className="px-5 text-left pb-2">
                    <SheetTitle className="text-base font-bold">Sesuaikan Pencarian</SheetTitle>
                  </SheetHeader>
                  <div className="px-1">
                    {/* FILTER MOBILE (Tanpa Props State Lagi) */}
                    <ProductFilter />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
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
            <ProductGrid products={products} isLoading={isLoading} />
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