'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { Button, Badge } from '@/components/ui';
import { formatPrice } from '@/utils';
import { useCartStore } from '@/stores';
import { CartItem } from '@/models';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();

  const activePrice = item.price;
  const totalActivePrice = activePrice * item.quantity;
  const totalOriginalPrice = (item.originalPrice || item.price) * item.quantity;
  const hasDiscount = item.originalPrice && item.originalPrice > item.price;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.color, item.size, item.quantity - 1);
    } else {
      removeItem(item.id, item.color, item.size);
    }
  };

  const handleIncrease = () => {
    const maxStockAllowed = 10;
    if (item.quantity < maxStockAllowed) {
      updateQuantity(item.id, item.color, item.size, item.quantity + 1);
    }
  };

  const productDetailUrl = `/products/${item.id}`;

  return (
    <article
      className="flex flex-row items-center gap-3 sm:gap-4 w-full text-foreground transition-all hover:border-border"
      aria-label={`Item keranjang: ${item.name}`}
    >
      {/* 1. FOTO PRODUK (Rasio Tetap Menggunakan Variabel Token :root) */}
      <Link
        href={productDetailUrl}
        className="shadow-sm relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-muted rounded-lg overflow-hidden border border-border group/img focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        tabIndex={-1} // Menghindari fokus ganda navigasi keyboard karena nama produk sudah bertindak sebagai Link utama
      >
        <Image
          src={item.image || "/TidakAdaGambar.png"}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 80px, 96px"
          className="object-cover transition-transform duration-500 group-hover/img:scale-105"
        />
      </Link>

      {/* 2. KONTEN DETAIL UTAMA */}
      <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center justify-between gap-3 w-full h-full">
        {/* Sisi Kiri Konten: Nama & Label Varian */}
        <div className="space-y-1.5 min-w-0">
          <Link
            href={productDetailUrl}
            className="font-bold text-sm sm:text-base text-foreground hover:text-primary transition-colors block tracking-tight truncate pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded"
          >
            {item.name}
          </Link>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <span className="capitalize">{item.color}</span>
            <span className="text-border" aria-hidden="true">
              •
            </span>
            <Badge variant="outline" className="text-[10px] px-1.5 py-0 rounded font-bold border-border bg-muted">
              {item.size}
            </Badge>
          </div>
        </div>

        {/* Sisi Kanan Konten: Pengendali Kuantitas & Penghapusan */}
        <div className="flex items-center gap-4 shrink-0 sm:mt-1 md:mt-0">
          {/* Stepper Kuantitas */}
          <div
            className="flex items-center gap-1.5 rounded-lg border border-border p-1 bg-background shadow-inner"
            role="group"
            aria-label="Atur jumlah produk"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleDecrease}
              aria-label={item.quantity === 1 ? 'Hapus produk dari keranjang' : 'Kurangi jumlah produk'}
              className="rounded-lg h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-colors"
            >
              {item.quantity === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
            </Button>

            <span
              className="w-7 text-center text-xs font-extrabold select-none text-foreground font-mono"
              aria-live="polite"
            >
              {item.quantity}
            </span>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleIncrease}
              aria-label="Tambah jumlah produk"
              className="rounded-lg h-7 w-7 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Tombol Hapus Utama Akses Desktop (Disembunyikan di Mobile Demi Efisiensi Ruang) */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => removeItem(item.id, item.color, item.size)}
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors hidden md:flex"
            aria-label={`Hapus ${item.name} dari keranjang`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* 3. BLOK INFORMASI HARGA (Fleksibel & Selalu Berada di Sisi Kanan Baris) */}
      <div className="flex flex-col items-end justify-center shrink-0 pl-2 self-start sm:self-center h-full space-y-1">
        <div className="text-right">
          <p className="font-black text-sm sm:text-base tracking-tight text-foreground leading-none">
            {formatPrice(totalActivePrice)}
          </p>
          {hasDiscount && (
            <p className="text-[11px] sm:text-xs text-muted-foreground line-through decoration-destructive/60 font-medium mt-1">
              {formatPrice(totalOriginalPrice)}
            </p>
          )}
        </div>

        {/* Tombol Akses Cepat Hapus Khusus Layar Ponsel Kecil */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => removeItem(item.id, item.color, item.size)}
          className="h-7 w-7 text-muted-foreground hover:text-destructive transition-colors md:hidden -mr-1"
          aria-label={`Hapus ${item.name}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </article>
  );
}
