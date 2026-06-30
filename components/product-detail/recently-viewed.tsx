'use client';

import { useEffect, useState } from 'react';
import { History } from 'lucide-react';
import type { Product } from '@/models';
import { ProductGrid } from '@/features/products';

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
    const trimmedList = list.slice(0, 10);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(trimmedList));

    // 5. Untuk keperluan UI di bagian bawah produk aktif, filter keluar currentProduct 
    // agar pembeli tidak melihat produk yang sama persis dengan yang di atas.
    const displayList = trimmedList
      .filter((item) => item.id !== currentProduct.id)
      .slice(0, MAX_ITEMS);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRecentProducts(displayList);
  }, [currentProduct]);

  // Jika tidak ada produk lain yang baru dilihat, sembunyikan section demi kebersihan UX
  if (recentProducts.length === 0) return null;

  return (
    <div className="w-full my-16 border-t border-border/60 pt-12 space-y-6">
      {/* Title Header */}
      <div className="space-y-1">
        <div className='flex flex-row items-center gap-2'>
          <History className="h-5 w-5 text-foreground" />
          <h2 className="text-xl font-bold tracking-tight text-foreground uppercase sm:text-2xl">
            Baru-baru Ini Dilihat
          </h2>
        </div>

        <p className="text-xs sm:text-sm">
          Produk yang terakhir kali Anda jelajahi di toko kami
        </p>
      </div>

      {/* Grid Minimalis Operasional */}
      <ProductGrid products={recentProducts} />
    </div>
  );
}