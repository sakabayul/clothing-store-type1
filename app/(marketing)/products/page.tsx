import type { Metadata } from 'next';
import { ProductPageClient } from './ProductPageClient';


export const metadata: Metadata = {
  title: 'Products | DWS Fashion',
  description: "Dapatkan baju Anda dengan harga terbaik di DWS Fashion. Kami menawarkan sejumlah produk yang berkualitas dan unik",
};

export default function ProductsPage() {
  return (
    <ProductPageClient />
  );
}
