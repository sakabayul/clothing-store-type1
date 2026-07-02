'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { formatPrice } from '@/utils';
import { useCartStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { CartItem } from '@/models';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();

  const activePrice = item.discountPrice || item.price;
  const totalActivePrice = activePrice * item.quantity;
  const totalOriginalPrice = item.price * item.quantity;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.color, item.size, item.quantity - 1);
    } else {
      // UX Operasional: Jika kuantitas digeser di bawah 1, langsung trigger hapus item
      removeItem(item.id, item.color, item.size);
    }
  };

  const handleIncrease = () => {
    if (item.quantity < item.maxStock) {
      updateQuantity(item.id, item.color, item.size, item.quantity + 1);
    }
  };

  const productDetailUrl = `/products/${item.slug}${item.variantId ? `?variant=${item.variantId}` : ''}`;

  return (
    <div className="flex flex-col sm:flex-row items-start gap-4 w-full bg-card py-2 text-foreground">
      
      {/* 1. FOTO PRODUK */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-muted rounded-xl overflow-hidden border border-border/60 shadow-sm">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 80px, 96px"
          className="object-cover"
        />
      </div>

      {/* 2. INFORMASI DETAIL & KONTROL KUANTITAS */}
      <div className="flex-1 space-y-2.5 w-full">
        <div className="space-y-0.5">
          <Link 
            href={productDetailUrl} 
            className="font-bold text-sm sm:text-base !text-primary hover:!text-muted-foreground transition-colors block tracking-tight line-clamp-1"
          >
            {item.name}
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <span className="capitalize">{item.color}</span>
            <span>•</span>
            <Badge variant="outline" className="text-[10px] px-1.5 py-0 rounded font-bold border-border bg-muted/30">
              {item.size}
            </Badge>
          </div>
        </div>

        {/* Kontrol Stepper Kuantitas yang Ramah Sentuhan */}
        <div className="flex items-center gap-2 w-fit rounded-lg border border-border p-0.5 bg-background shadow-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleDecrease}
            className="h-7 w-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            {item.quantity === 1 ? (
              <Trash2 className="h-3.5 w-3.5 text-destructive/80" />
            ) : (
              <Minus className="h-3.5 w-3.5" />
            )}
          </Button>
          <span className="w-8 text-center text-xs font-bold select-none text-foreground">
            {item.quantity}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleIncrease}
            disabled={item.quantity >= item.maxStock}
            className="h-7 w-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* 3. INFORMASI HARGA & TOMBOL HAPUS */}
      <div className="flex sm:flex-col justify-between sm:justify-start items-center sm:items-end w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-border/40 gap-4">
        {/* Detail Kalkulasi Harga */}
        <div className="text-left sm:text-right space-y-0.5">
          <p className="font-extrabold text-sm sm:text-base tracking-tight text-foreground">
            {formatPrice(totalActivePrice)}
          </p>
          {item.discountPrice && (
            <p className="text-xs text-muted-foreground line-through decoration-destructive/60 font-medium">
              {formatPrice(totalOriginalPrice)}
            </p>
          )}
        </div>

        {/* Tombol Hapus (Desktop/Tablet disembunyikan jika qty=1 karena sudah ada icon sampah di dalam stepper) */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => removeItem(item.id, item.color, item.size)}
          className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          title="Hapus Produk"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

    </div>
  );
};