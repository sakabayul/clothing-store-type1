import { Metadata } from 'next';
import { CartContainer } from '@/features/cart/components/CartContainer';

export const metadata: Metadata = {
  title: 'Keranjang | DWS Fashion',
  description: 'Kelola daftar belanjaan fashion pilihan Anda sebelum melakukan checkout.',
};

export default function CartPage() {
  return (
    <main className="min-h-screen w-full bg-background">
      <CartContainer />
    </main>
  );
}