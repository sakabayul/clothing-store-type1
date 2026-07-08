'use client';

import { History } from 'lucide-react';
import { ProductGrid } from '@/features/products';
import type { Product } from '@/models';
import { useEffect, useState } from 'react';

interface RecentlyViewedProps {
  currentProduct: Product;
}

const LOCAL_STORAGE_KEY = 'vibe_retail_recently_viewed';
const MAX_ITEMS = 4; // Batas item operasional UI

export function RecentlyViewed({ currentProduct }: RecentlyViewedProps) {
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !currentProduct) return;

    // 1. Ambil data lama dari localStorage
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    let list: Product[] = stored ? JSON.parse(stored) : [];

    // 2. Filter keluar produk saat ini jika sebelumnya sudah pernah ada (menghindari duplikasi)
    list = list.filter((item) => item.id !== currentProduct.id);

    // 3. Masukkan produk saat ini ke urutan paling depan (terbaru dilihat)
    list.unshift(currentProduct);

    // 4. Batasi maksimal penyimpanan (misal simpan max 10 data di storage, tapi di UI tampil 4)
    const trimmedList = list.slice(0, 5);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(trimmedList));

    // 5. Untuk keperluan UI di bagian bawah produk aktif, filter keluar currentProduct
    // agar pembeli tidak melihat produk yang sama persis dengan yang di atas.
    const displayList = trimmedList.filter((item) => item.id !== currentProduct.id).slice(0, MAX_ITEMS);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRecentProducts(displayList);
  }, [currentProduct]);

  // Jika tidak ada produk lain yang baru dilihat, sembunyikan section demi kebersihan UX
  if (recentProducts.length === 0) return null;

  return (
    <section
      className="w-full mt-16 border-t border-border/60 pt-12 space-y-6"
      aria-labelledby="recommendations-heading"
    >
      {/* JUDUL BAR - RESPONSIF & DIOPTIMALKAN UNTUK MOBILE/DESKTOP */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-2">
        <div className="space-y-1.5 max-w-2xl">
          {/* Label Atas / Kategori Visualisasi */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <History className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </div>
            <h2
              id="recommendations-heading"
              className="text-lg sm:text-xl font-black tracking-tight text-foreground uppercase"
            >
              Baru-baru Ini Dilihat
            </h2>
          </div>

          {/* Deskripsi Sub-judul */}
          <p className="text-xs sm:text-sm text-foreground leading-relaxed pl-1">
            Produk yang terakhir kali Anda jelajahi di toko kami
          </p>
        </div>
      </div>

      {/* Grid List Produk */}
      <ProductGrid products={recentProducts} />
    </section>
  );
}
