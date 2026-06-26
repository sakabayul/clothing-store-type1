import { Suspense } from 'react';
import { ProductPageClient } from './ProductPageClient';

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading products...</div>}>
      <ProductPageClient />
    </Suspense>
  );
}
