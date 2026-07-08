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
          <div className="flex items-start gap-3 min-w-0 flex-1">
            {/* Kontainer Icon Kontras Tinggi (A11y Berbasis :root variables) */}
            <div 
              className="flex items-center justify-center h-10 w-10 shrink-0 rounded-xl bg-primary/10 text-primary border border-primary/20 transition-colors"
              aria-hidden="true"
            >
              <Sparkles className="h-5 w-5 fill-current animate-pulse-slow" />
            </div>

            {/* Detail Teks Judul Dinamis */}
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:flex-wrap">
                <h1 
                  id="page-title"
                  className="text-lg sm:text-xl md:text-2xl font-black tracking-tight text-foreground leading-tight break-words pr-2"
                >
                  {activeFilters.search ? (
                    <>
                      Hasil Pencarian:{' '}
                      <span className="text-primary font-bold">&quot;{activeFilters.search}&quot;</span>
                    </>
                  ) : (
                    'Semua Produk'
                  )}
                </h1>
                
                {/* Badge Status menggunakan variabel teks :root kontras tinggi (.text-muted-foreground) */}
                <Badge 
                  variant="secondary" 
                  className="w-fit font-bold text-[11px] uppercase tracking-wider text-muted-foreground bg-muted/70 hover:bg-muted/70 px-2 py-0.5 rounded-md shrink-0"
                >
                  {hasProducts ? `${products.length} Produk` : '0 Produk'}
                </Badge>
              </div>
              
              {/* Subtitle untuk konteks UX yang lebih operasional dan ramah pembaca layar (A11y) */}
              <p className="text-xs text-muted-foreground font-normal hidden sm:block">
                Menampilkan koleksi pakaian kerja terbaik yang dikurasi khusus untuk Anda.
              </p>
            </div>

            
          </div>
          {/* Sisi Kanan: Kontrol Aksi Filter Mobile & Desktop Sorting Area */}
            <div className="flex items-center gap-2 w-full md:w-auto shrink-0 pt-1 md:pt-0 border-t border-border/40 md:border-t-0">
              <div className="w-full md:w-auto flex justify-end items-center">
                {/* Komponen Pemicu Filter Shadcn Sheet / Drawer */}
                <MobileFilter />
              </div>
            </div>

          {/* RENDER GRID DATA */}
          {error ? (
            <div className="flex flex-col items-center justify-center text-center py-16 border border-dashed border-destructive/30 rounded-lg bg-destructive/5 gap-3">
              <AlertCircle className="h-10 w-10 text-destructive animate-pulse" />
              <h3 className="font-bold text-foreground text-sm">Gagal Memuat Produk</h3>
              <p className="text-xs text-muted-foreground max-w-xs">Terjadi gangguan jaringan, silakan coba beberapa saat lagi.</p>
            </div>
          ) : !isLoading && !hasProducts ? (
            <div className="flex flex-col items-center justify-center text-center py-20 border border-dashed border-border rounded-lg bg-muted/20 gap-4">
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