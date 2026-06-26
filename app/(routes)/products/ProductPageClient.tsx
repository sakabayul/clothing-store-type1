'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, PackageOpen, AlertCircle, RefreshCw } from 'lucide-react';
import { ProductGrid, ProductFilter } from '@/features/products/components';
import { useCategories } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import type { ProductFilterParams } from '@/models';
import { useProductsInfinite } from '@/features/products/hooks/useProducts';
import { useDebounce } from '@/hooks/useDebounce';

export function ProductPageClient() {
  const router = useRouter();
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

  const debouncedFilters = useDebounce(filters, 1000);

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useProductsInfinite(debouncedFilters);

  const products = useMemo(() => {

    return (
      data?.pages.flatMap(
        page => page.data
      ) ?? []
    );

  }, [data]);

  // Sinkronisasi State Filter ke URL Query String Browser
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.categories?.length) params.set('categories', filters.categories.join(','));
    if (filters.minPrice) params.set('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice.toString());
    if (filters.sortBy) params.set('sortBy', filters.sortBy);

    router.replace(`/products?${params.toString()}`);

  }, [filters, router]);

  const hasProducts = products.length > 0;

  // 1. Ambil nilai search murni dari parameter URL Next.js
  const currentSearchParam = searchParams.get('search');

  // 2. Sinkronkan ke dalam state lokal saat parameter URL berubah
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilters((prev) => ({
      ...prev,
      search: currentSearchParam || undefined,
      page: 1, // Reset halaman ke 1 setiap kali ada pencarian baru dari luar
    }));
  }, [currentSearchParam]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* 1. FILTER DESKTOP: Disembunyikan di layar < lg (tablet/mobile) */}
        <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24">
          <ProductFilter
            filters={filters}
            onFilterChange={setFilters}
            categories={categories}
            maxPrice={500000}
          />
        </aside>

        {/* 2. MAIN APP CONTENT AREA */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          
          {/* Header Konten, Informasi, dan Pemicu Filter Mobile */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
                {filters.search ? `Hasil Pencarian: "${filters.search}"` : 'Semua Produk'}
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

            {/* FILTER MOBILE TRIGGER: Hanya muncul di tablet & mobile (< lg) */}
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
                    <ProductFilter
                      filters={filters}
                      onFilterChange={setFilters}
                      categories={categories}
                      maxPrice={500000}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* 3. CONDITIONAL RENDER: LOADING, ERROR, & EMPTY STATES */}
          {error ? (
            <div className="flex flex-col items-center justify-center text-center py-16 border border-dashed border-destructive/30 rounded-2xl bg-destructive/5 gap-3">
              <AlertCircle className="h-10 w-10 text-destructive animate-pulse" />
              <div className="space-y-1">
                <h3 className="font-bold text-foreground text-sm">Gagal Memuat Produk</h3>
                <p className="text-xs text-muted-foreground max-w-xs">Terjadi gangguan jaringan, silakan coba beberapa saat lagi.</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => setFilters({ ...filters })} className="gap-1.5 mt-1 border-destructive/20 text-destructive hover:bg-destructive/10">
                <RefreshCw className="h-3 w-3" /> Coba Lagi
              </Button>
            </div>
          ) : !isLoading && !hasProducts ? (
            <div className="flex flex-col items-center justify-center text-center py-20 border border-dashed border-border rounded-2xl bg-muted/20 gap-4">
              <div className="p-4 bg-muted rounded-full text-muted-foreground/60">
                <PackageOpen className="h-10 w-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-foreground text-base">Produk Tidak Ditemukan</h3>
                <p className="text-sm text-muted-foreground max-w-sm">Tidak ada produk yang cocok dengan kombinasi filter atau kata kunci pencarian Anda saat ini.</p>
              </div>
            </div>
          ) : (
            /* Main Layout Grid */
            <ProductGrid products={products} isLoading={isLoading} />
          )}

          {/* 4. LOAD MORE INTERACTION */}
          {hasNextPage  && (
            <div className="mt-12 flex justify-center pt-4">
              <Button
                variant="outline"
                size="lg"
                className="font-semibold px-8 h-11 border-border shadow-sm hover:bg-accent hover:text-accent-foreground rounded-xl text-sm transition-all duration-250 active:scale-98"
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