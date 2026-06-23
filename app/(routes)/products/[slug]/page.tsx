/**
 * Product Detail Page
 * Display single product with variants and details
 */

'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ProductDetail } from '@/features/products/components';
import { useProducts } from '@/hooks';
import { LoadingSpinner } from '@/components/ui';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data: products = [], isLoading } = useProducts({ limit: 100 });
  const product = products.find((p) => p.slug === slug);

  if (isLoading) {
    return <LoadingSpinner size="md" />;
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-semibold">Product not found</p>
        <Link href="/products" className="text-blue-600 hover:underline mt-2 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Show success toast - can be enhanced with a toast library
    alert('Product added to cart!');
  };

  return (
    <div>
      <Link href="/products" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Products
      </Link>
      <ProductDetail product={product} onAddToCart={handleAddToCart} />
    </div>
  );
}
