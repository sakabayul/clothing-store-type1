'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/shared/ui';
import { ProductGrid } from '@/features/products/components';
import { useProducts, useCategories } from '@/hooks';
import { formatPrice, getDiscountPercentage } from '@/shared/lib/utils';

export default function Home() {
  const { data: products = [] } = useProducts({ limit: 8 });
  const { data: categories = [] } = useCategories();

  const featuredProducts = products.filter((p) => p.discountPrice).slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white z-10">
            <h1 className="text-5xl font-bold mb-4">Fashion Terkini</h1>
            <p className="text-xl mb-8">Koleksi pakaian premium dengan harga terjangkau</p>
            <Link href="/products">
              <Button size="lg" variant="secondary">
                Shop Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/products?categories=${cat.slug}`}>
              <div className="relative h-40 rounded-lg overflow-hidden cursor-pointer group">
                {cat.image && (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                )}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/10 transition-all flex items-center justify-center">
                  <span className="text-white font-bold text-center">{cat.name}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo Section */}
      <section className="bg-red-50 rounded-xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Special Discount!</h2>
            <p className="text-gray-600 mb-4">Get up to 40% off on selected items</p>
            <Link href="/products">
              <Button>Shop Promo</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured/Discount Products */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">On Sale</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`}>
              <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden group mb-3 cursor-pointer">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
                  -{getDiscountPercentage(product.price, product.discountPrice)}%
                </div>
              </div>
              <h3 className="font-semibold text-gray-800 line-clamp-1">{product.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-blue-600">
                  {formatPrice(product.discountPrice || product.price)}
                </span>
                {product.discountPrice && (
                  <span className="text-sm text-gray-500 line-through">{formatPrice(product.price)}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All Products Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Latest Products</h2>
          <Link href="/products">
            <Button variant="outline">View All</Button>
          </Link>
        </div>
        <ProductGrid products={products} />
      </section>
    </div>
  );
}
