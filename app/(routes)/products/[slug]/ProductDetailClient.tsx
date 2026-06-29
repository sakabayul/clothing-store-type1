'use client';

import { useState, useEffect } from 'react';
import { useHydrated } from '@/hooks/use-hydrated';
import type { Product, CartItem } from '@/models';
import { Badge, Button, Separator } from '@/components/ui';
import { useCartStore, useWishlistStore } from '@/stores';
import { ShoppingBag, Heart, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';

import { ProductGallery } from '@/components/product-detail/product-gallery';
import { ProductInfo } from '@/components/product-detail/product-info';
import { ProductVariants } from '@/components/product-detail/product-variants';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailProps) {
  const mounted = useHydrated();

  // State Management
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]?.size || 'S');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Stores
  const { addItem: addToCart } = useCartStore();
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  // Deriving Variant State
  const currentVariant = product.variants.find((v) => v.color === selectedColor && v.size === selectedSize);
  const maxStock = currentVariant?.stock || 0;
  const isStockAvailable = maxStock > 0;

  // Reset kuantitas ke 1 jika kombinasi varian warna/ukuran berubah
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuantity(1);
  }, [selectedColor, selectedSize]);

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-2 sm:p-4 bg-background rounded-2xl">
      
      {/* SISI KIRI: Visual Component */}
      <ProductGallery product={product} />

      {/* SISI KANAN: Operational Info & Transaction Component */}
      <div className="lg:col-span-7 space-y-6">
        <ProductInfo product={product} />
        
        <Separator className="bg-border/60" />

        <ProductVariants 
          product={product}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
        />

        {/* Status Stok */}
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

        {/* Kontrol Kuantitas */}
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

        {/* Tombol Aksi */}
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
            onClick={() => (inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id))}
            className={`h-12 w-12 rounded-xl border-border px-0 shrink-0 transition-all ${
              mounted && inWishlist ? 'text-destructive bg-destructive/10 border-destructive/20 hover:bg-destructive/20' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Heart className={`h-5 w-5 ${mounted && inWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Informasi Garansi Fisik */}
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
}