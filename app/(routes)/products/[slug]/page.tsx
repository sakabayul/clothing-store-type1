import Link from 'next/link';

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetail } from '@/features/products/components';
import { getProductBySlug } from "@/features/products/services/productService";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }
  console.log("keywords:", [product.name, ...(product.categories ?? [])])
  return {
    title: `${product.name} | Your Store`,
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
export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  
  const product = await getProductBySlug(slug);


  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-8">
      <Link href="/products" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Products
      </Link>
      <ProductDetail product={product} />
    </div>
  );
}
