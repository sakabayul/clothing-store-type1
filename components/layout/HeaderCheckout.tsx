import Link from 'next/link';

import { Button } from '@/components/ui';
import { ShieldCheck, ArrowLeft, Shirt } from 'lucide-react';
import { getStoreProfile } from '@/services/store.service';

export async function HeaderCheckout() {
  const storeProfile = await getStoreProfile();
  return (
      <header className="w-full border-b border-border/60 bg-background sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl h-16 flex items-center justify-between">
          
          {/* Tombol Kembali ke Keranjang (UX Penyelamat jika user ingin mengubah pesanan) */}
          <Button 
            variant="ghost" 
            size="sm" 
            asChild 
            className="rounded-xl text-muted-foreground hover:text-foreground text-xs font-semibold gap-2 h-9"
          >
            <Link href="/cart">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Kembali ke Keranjang</span>
              <span className="sm:hidden">Keranjang</span>
            </Link>
          </Button>

          {/* Logo Brand Sentral */}
          <Link href="/" className="flex items-center gap-2 group absolute left-1/2 -translate-x-1/2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Shirt className="h-4 w-4" />
            </div>
            <span className="font-black text-base tracking-tight uppercase hidden md:inline">
              { storeProfile.name }
            </span>
          </Link>

          {/* Badge Keamanan (Meningkatkan rasa aman & trust pembeli saat bertransaksi) */}
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/10">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
            <span className="hidden md:inline">Secure Checkout</span>
          </div>

        </div>
      </header>
  );
}