'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, Heart, Star, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatPrice, getDiscountPercentage } from '@/utils';
import { useCartStore, useWishlistStore } from '@/stores';
import type { Product, CartItem } from '@/models';

interface ProductDetailProps {
  product: Product;
  onAddToCart?: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  // UX: Mengendalikan gambar aktif di galeri utama
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]?.size || 'S');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { addItem: addToCart } = useCartStore();
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const currentVariant = product.variants.find((v) => v.color === selectedColor && v.size === selectedSize);
  const maxStock = currentVariant?.stock || 0;
  const isStockAvailable = maxStock > 0;
  const discountPercent = getDiscountPercentage(product.price, product.discountPrice);

  const handleAddToCart = async () => {
    if (!isStockAvailable) return;
    setIsAddingToCart(true);

    const cartItem: CartItem = {
      id: product.id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      discountPrice: product.discountPrice,
      color: selectedColor,
      size: selectedSize,
      quantity,
      maxStock,
    };

    addToCart(cartItem);
    alert('Product added to cart!');

    setIsAddingToCart(false);
    setQuantity(1);
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const [mounted, setMounted] = React.useState(false);
  
  // Efek ini hanya berjalan di sisi browser (klien) setelah mount
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-2 sm:p-4 bg-background rounded-2xl">
      
      {/* KIRI: IMAGE GALLERY CONTAINER (5 Kolom) */}
      <div className="lg:col-span-5 space-y-4">
        {/* Frame Gambar Utama */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-border bg-muted/40 group shadow-sm">
          <Image
            src={product.images[activeImageIndex]}
            alt={product.name}
            fill
            priority={activeImageIndex === 0}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.discountPrice && (
            <Badge variant="destructive" className="absolute top-4 left-4 font-bold px-2.5 py-1 text-sm shadow-md rounded-lg animate-pulse">
              Potongan {discountPercent}%
            </Badge>
          )}
        </div>

        {/* Galeri Thumbnail Bar */}
        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                className={`cursor-pointer relative aspect-square rounded-xl overflow-hidden bg-muted/40 border-2 transition-all p-0 ${
                  activeImageIndex === idx 
                    ? 'border-primary ring-2 ring-primary/20 ring-offset-1' 
                    : 'border-border/60 hover:border-muted-foreground/30'
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  width={400}
                  height={400}
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* KANAN: PRODUCT DETAILS INFO (7 Kolom) */}
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
            {product.name}
          </h1>
          
          {/* Rating Kontemporer */}
          <div className="flex items-center gap-2">
            <div className="flex items-center text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 text-xs font-semibold">
              <Star className="h-3.5 w-3.5 fill-current mr-1" />
              {product.rating.toFixed(1)}
            </div>
            <span className="text-xs text-muted-foreground">• Terjual secara profesional</span>
          </div>
        </div>

        {/* Harga Terstandarisasi */}
        <div className="p-4 rounded-xl border border-border/80 bg-muted/20 flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Harga Terbaik</span>
          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold text-foreground tracking-tight">
              {formatPrice(product.discountPrice || product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-base text-muted-foreground line-through decoration-destructive/80 font-medium">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>

        {/* Deskripsi */}
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Deskripsi Produk</h3>
          <p className="text-sm text-muted-foreground leading-relaxed font-light">{product.description}</p>
        </div>

        <Separator className="bg-border/60" />

        {/* Pemilihan Varian Warna */}
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-foreground">
            <span>Pilihan Warna</span>
            <span className="text-muted-foreground normal-case font-medium">{selectedColor}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => {
              const isSelected = selectedColor === color.color;
              return (
                <button
                  key={color.color}
                  type="button"
                  onClick={() => {
                    setSelectedColor(color.color);
                    setQuantity(1);
                  }}
                  className={`cursor-pointer relative w-8 h-8 rounded-full border-2 transition-all p-0 ${
                    isSelected 
                      ? 'border-primary ring-2 ring-primary/30 ring-offset-2 scale-105' 
                      : 'border-border/60 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.color}
                >
                  {isSelected && (
                    <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-background invert" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pemilihan Varian Ukuran */}
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-foreground">
            <span>Ukuran Tersedia</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {product.sizes.map((size) => {
              const variant = product.variants.find((v) => v.color === selectedColor && v.size === size.size);
              const isAvailable = variant && variant.stock > 0;
              const isSelected = selectedSize === size.size;

              return (
                <Button
                  key={size.size}
                  type="button"
                  variant={isSelected ? 'default' : 'outline'}
                  disabled={!isAvailable}
                  onClick={() => {
                    setSelectedSize(size.size);
                    setQuantity(1);
                  }}
                  className={`h-10 px-4 font-bold text-xs rounded-lg transition-all ${
                    !isSelected && isAvailable && 'border-border bg-card text-foreground hover:bg-accent'
                  } ${!isAvailable && 'opacity-40 cursor-not-allowed line-through'}`}
                >
                  {size.size}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Status Ketersediaan Stok */}
        <div className="text-xs">
          {isStockAvailable ? (
            <Badge variant="outline" className={`font-semibold rounded-md border-green-500/20 px-2 py-0.5 ${
              maxStock <= 10 ? 'bg-amber-500/10 text-amber-600' : 'bg-green-500/10 text-green-600'
            }`}>
              {maxStock <= 10 ? `⚠️ Stok Menipis: Sisa ${maxStock} item` : '✓ Stok Tersedia'}
            </Badge>
          ) : (
            <Badge variant="destructive" className="font-semibold rounded-md px-2 py-0.5">
              ✕ Stok Habis untuk Kombinasi Ini
            </Badge>
          )}
        </div>

        <Separator className="bg-border/60" />

        {/* Kontrol Kuantitas Jumlah Pesanan */}
        {isStockAvailable && (
          <div className="space-y-3">
            <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Jumlah Pembelian</label>
            <div className="flex items-center gap-2.5 w-fit rounded-lg border border-border p-1 bg-card shadow-sm">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="h-8 w-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="w-10 text-center font-bold text-sm text-foreground select-none">
                {quantity}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
                disabled={quantity >= maxStock}
                className="h-8 w-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}

        {/* TOMBOL AKSI UTAMA */}
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            size="lg"
            onClick={handleAddToCart}
            disabled={!isStockAvailable || isAddingToCart}
            className="flex-1 font-bold h-12 rounded-xl text-sm bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 transition-all duration-200"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            {isAddingToCart ? 'Memasukkan...' : 'Tambah ke Keranjang'}
          </Button>
          
          <Button
            type="button"
            size="lg"
            variant={mounted && inWishlist ? 'secondary' : 'outline'}
            onClick={handleWishlistToggle}
            className={`h-12 w-12 rounded-xl border-border px-0 shrink-0 transition-all ${
              mounted && inWishlist ? 'text-destructive bg-destructive/10 border-destructive/20 hover:bg-destructive/20' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Heart className={`h-5 w-5 ${mounted && inWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Informasi Garansi Tambahan Operasional */}
        <div className="grid grid-cols-2 gap-4 pt-2 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-2 border border-border/40 p-2.5 rounded-lg bg-muted/10">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>100% Produk Original</span>
          </div>
          <div className="flex items-center gap-2 border border-border/40 p-2.5 rounded-lg bg-muted/10">
            <Truck className="h-4 w-4 text-primary" />
            <span>Bisa COD / Bebas Ongkir</span>
          </div>
        </div>

      </div>
    </div>
  );
};