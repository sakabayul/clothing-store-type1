import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui';

export function CartEmptyState() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl flex items-center justify-center min-h-[70vh]">
      <div className="w-full flex flex-col items-center justify-center text-center py-16 px-6 border-2 border-dashed border-border rounded-lg bg-muted/20 gap-5 shadow-sm">
        <div className="p-5 bg-background border border-border/80 rounded-lg text-muted-foreground shadow-sm">
          <ShoppingBag className="h-10 w-10 text-primary" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
            Keranjang Belanja Kosong
          </h2>
          <p className="text-sm text-foreground max-w-sm leading-relaxed">
            Kamu belum menambahkan produk apa pun. Yuk, jelajahi koleksi fashion terbaru kami dan temukan gaya favoritmu!
          </p>
        </div>
        <Button 
          size="lg" 
          asChild 
          className="font-semibold px-6 h-12 !text-primary-foreground transition-transform active:scale-95 shadow-md shadow-primary/10"
        >
          <Link href="/products" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Mulai Belanja
          </Link>
        </Button>
      </div>
    </div>
  );
}