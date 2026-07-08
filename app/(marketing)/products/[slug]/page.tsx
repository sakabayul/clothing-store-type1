import Link from 'next/link';

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetailClient } from '@/components/product-detail/ProductDetailClient';
import { getProductBySlug, getProductsByCategories } from '@/services/product.service';


type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = await getProductBySlug(slug);
  
  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} | DWS Fashion`,
    description: product.description ?? `Buy ${product.name} at the best price`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.images[0],
          width: 800,
          height: 800,
          alt: product.name,
        }
      ],
    },
    keywords: [
      product.name,
      ...(product.categories ?? []),
    ]
  };
}

export default async function ProductDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  
  const variantId = typeof resolvedSearchParams.variant === 'string' 
  ? resolvedSearchParams.variant 
  : undefined;
  const product = await getProductBySlug(slug);
  
  if (!product) {
    notFound();
  }
  
  const recommendedProducts = await getProductsByCategories(
    product.categories, 
    product.id,
    4 // Ambil top 4 teratas yang paling sesuai kategorinya
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-8">
      <Link href="/products" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Products
      </Link>
      <ProductDetailClient product={product} recommendedProducts={recommendedProducts} initialVariantId={variantId} />
    </div>
  );
}
