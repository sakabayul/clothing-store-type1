'use client';

import { toast } from 'sonner';
import { ProductTabs } from './product-tabs';
import { useHydrated } from '@/hooks/use-hydrated';
import { RecentlyViewed } from './recently-viewed';
import { Product, CartItem } from '@/models';
import { ProductRecommendations } from './product-recommendations';
import { useRouter, usePathname } from 'next/navigation';
import { Badge, Button, Separator } from '@/components/ui';
import { useCartStore, useWishlistStore } from '@/stores';
import { useState, useEffect, useTransition } from 'react';
import { ShoppingBag, Heart, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';

// Components product-detail
import { ProductInfo } from '@/components/product-detail/product-info';
import { ProductGallery } from '@/components/product-detail/product-gallery';
import { ProductVariants } from '@/components/product-detail/product-variants';


interface ProductDetailProps {
  product: Product;
  recommendedProducts: Product[];
  initialVariantId?: string;
}

export function ProductDetailClient({ product, recommendedProducts, initialVariantId }: ProductDetailProps) {
  const mounted = useHydrated();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  // 1. INITIAL STATE RESOLVER: Cari varian default berdasarkan URL query (?variant=) jika ada
  const initialVariant = product.variants.find((v) => v.id === initialVariantId) || product.variants[0];

  const [selectedColor, setSelectedColor] = useState(initialVariant?.color.name || '');
  const [selectedSize, setSelectedSize] = useState(initialVariant?.size || 'S');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Stores
  const { addItem: addToCart } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  
  const items = useWishlistStore(state => state.items);
  const inWishlist = items.includes(product.id);

  // 2. DERIVING VARIANT STATE: Cari varian yang aktif saat ini berdasarkan kombinasi warna & ukuran
  const currentVariant = product.variants.find(
    (v) => v.color.name === selectedColor && v.size === selectedSize
  );
  const maxStock = currentVariant?.stock || 0;
  const isStockAvailable = maxStock > 0;

  // 3. SYNCHRONIZE URL PARAMETER: Perbarui URL (?variant=ID) secara otomatis ketika kombinasi varian berubah
  useEffect(() => {
    if (currentVariant?.id) {
      startTransition(() => {
        router.replace(`${pathname}?variant=${currentVariant.id}`, { scroll: false });
      });
    }
  }, [currentVariant?.id, pathname, router]);

  const handleColorChange = (colorName: string) => {
    setSelectedColor(colorName);
    setQuantity(1);
    
    // Auto-select ukuran pertama yang tersedia untuk warna baru ini jika ukuran saat ini kosong/stok habis
    const matchWithSameSize = product.variants.find((v) => v.color.name === colorName && v.size === selectedSize);
    if (!matchWithSameSize || matchWithSameSize.stock === 0) {
      const firstAvailable = product.variants.find((v) => v.color.name === colorName && v.stock > 0);
      if (firstAvailable) setSelectedSize(firstAvailable.size);
    }
  };

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
    setQuantity(1);
  };

  const handleAddToCart = async () => {
    // 1. Guard Clauses (Validasi Awal)
    if (!isStockAvailable) return;
    if (!selectedColor || !selectedSize) {
      toast.error('Pilihan Belum Lengkap', { description: 'Silakan pilih warna dan ukuran terlebih dahulu.' });
      return;
    }

    try {
      setIsAddingToCart(true);
      // 2. Pembuatan Data Payload
      const cartItem: CartItem = {
        id: `${product.slug}?variant=${currentVariant?.id}`, // Rekomendasi: ID Unik kombinasi varian
        productId: product.id,
        name: product.name,
        image: product.images[0] || '/placeholder.png', // Fallback aman jika array gambar kosong
        price: product.discountPrice || product.price,
        originalPrice: product.price,
        color: selectedColor,
        size: selectedSize,
        quantity,
      };

      // 3. Proses Asinkronus (Simulasi / API Hit)
      await new Promise((resolve) => setTimeout(resolve, 600));
      addToCart(cartItem); // Buat asinkronus jika nanti terhubung ke backend/database

      // 4. Feedback Sukses (UX)
      toast.success('Berhasil Ditambahkan', {
        description: `${quantity}x ${product.name} (${selectedColor} - Ukuran ${selectedSize}) masuk ke keranjang.`,
        className: "flex flex-col items-start gap-3 p-4 w-full sm:w-[380px]",
        action: {
          label: 'Lihat Keranjang',
          onClick: () => router.push('/cart'), // Menggunakan navigasi SPA Next.js tanpa refresh halaman
        },
        actionButtonStyle: {
          backgroundColor: 'var(--primary-foreground)',
          color: 'var(--primary)',
          fontWeight: 'bold',
        },
      });

      // Reset quantity hanya jika berhasil
      setQuantity(1);

    } catch (error) {
      console.error('Gagal menambahkan ke keranjang:', error);
      toast.error('Gagal Menambahkan', {
        description: 'Terjadi kesalahan sistem, silakan coba beberapa saat lagi.',
      });
    } finally {
      // 5. Cleanup State (Pasti dieksekusi baik sukses maupun gagal)
      setIsAddingToCart(false);
    }
  };

  return (
    <>
      {/* PRODUK */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-2 sm:p-4 bg-background rounded-lg">
        {/* SISI KIRI: Visual Component */}
        <ProductGallery product={product} />

        {/* SISI KANAN: Operational Info & Transaction Component */}
        <div className="lg:col-span-8 space-y-6">
          <ProductInfo product={product} />

          <Separator className="bg-border/60" />

          <ProductVariants
            product={product}
            selectedColor={selectedColor}
            setSelectedColor={handleColorChange}
            selectedSize={selectedSize}
            setSelectedSize={handleSizeChange}
          />

          {/* Status Stok */}
          <div className="text-xs">
            {isStockAvailable ? (
              <Badge
                variant="outline"
                className={`font-semibold border-green-500/20 px-2 py-0.5 ${
                  maxStock <= 10 ? 'bg-amber-500/10 text-amber-600' : 'bg-green-500/10 text-green-600'
                }`}
              >
                {maxStock <= 10 ? `⚠️ Stok Menipis: Sisa ${maxStock} item` : '✓ Stok Tersedia'}
              </Badge>
            ) : (
              <Badge variant="destructive" className="font-semibold px-2 py-0.5">
                ✕ Stok Habis untuk Kombinasi Ini
              </Badge>
            )}
          </div>

          <Separator className="bg-border/60" />

          {/* Kontrol Kuantitas */}
          {isStockAvailable && (
            <div className="space-y-3">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Jumlah Pembelian</label>
              <div className="flex items-center gap-0 sm:gap-2.5 w-fit rounded-md sm:rounded-lg border border-border p-1 bg-card shadow-sm">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  <Minus className="h-2 w-2" />
                </Button>
                <span className="w-10 text-center font-bold text-xs sm:text-sm text-foreground select-none">{quantity}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
                  disabled={quantity >= maxStock}
                  className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  <Plus className="h-2 w-2" />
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
              className="flex-1 font-bold h-12 !text-sm shadow-md shadow-primary/10 transition-all duration-200"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              {isAddingToCart ? 'Memasukkan...' : 'Tambah ke Keranjang'}
            </Button>

            <Button
              type="button"
              size="lg"
              variant={mounted && inWishlist ? 'secondary' : 'outline'}
              onClick={() => {
                if (inWishlist) {
                  removeFromWishlist(product.id);
                  toast.info('Dihapus dari Wishlist');
                } else {
                  addToWishlist(product.id);
                  toast.success('Ditambahkan ke Wishlist');
                }
              }}
              className={`h-12 w-12 border-border px-0 shrink-0 transition-all ${
                mounted && inWishlist
                  ? 'text-destructive bg-destructive/10 border-destructive/20 hover:bg-destructive/20'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Heart className={`h-5 w-5 ${mounted && inWishlist ? 'fill-current' : ''}`} />
            </Button>
          </div>

          {/* Informasi Garansi Fisik */}
          <div className="text-xs grid grid-cols-2 gap-4 pt-2">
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

      {/* DETAIL & SIZE GUIDE TABS */}
      <ProductTabs
        description={product.description}
        modelWearingSize={product.modelWearingSize}
        modelHeight={product.modelHeight}
        modelWeight={product.modelWeight}
        infoCare={product.infoCare}
        notes={product.notes}
        sizeGuideData={product.sizeGuideTable}
        sizeGuideImage={product.sizeGuideImage}
      />

      <ProductRecommendations products={recommendedProducts} />
      <RecentlyViewed currentProduct={product} />
    </>
  );
}