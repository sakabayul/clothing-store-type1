import type { Metadata } from 'next';
import { WishlistContent } from '@/components/wishlist/WishlistContent';


export const metadata: Metadata = {
  title: 'Wishlist Saya | Toko Baju Profesional',
  description: 'Lihat dan atur daftar baju impian yang sudah Anda simpan.',
};

export default function WishlistPage() {
  return <WishlistContent />;
}