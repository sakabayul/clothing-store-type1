import Link from 'next/link';
import { Tag, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function PromoSection() {
  return (
    <section className="relative overflow-hidden border border-destructive/20 bg-gradient-to-br from-destructive/10 via-background to-muted p-8 md:p-12 shadow-sm my-12">
      {/* Aksesori Dekoratif Latar Belakang (Abstract UI Shape) */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-destructive/5 blur-2xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-primary/5 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        
        {/* Kiri: Teks Informasi & Penawaran */}
        <div className="space-y-4 max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="destructive" className="font-bold tracking-wide px-2.5 py-0.5 rounded-full text-xs uppercase animate-pulse">
              <Tag className="mr-1 h-3 w-3" /> Flash Sale
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3 w-3 text-amber-500" /> Penawaran Terbatas Minggu Ini
            </span>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              Diskon Spesial, <span className="text-destructive">Hemat Hingga 40%!</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Dapatkan potongan harga langsung untuk produk fashion pilihan tanpa minimum pembelian. Upgrade gaya berpakaianmu sekarang sebelum kehabisan stok.
            </p>
          </div>
        </div>

        {/* Kanan: Tombol Tindakan (Call to Action) */}
        <div className="flex items-center shrink-0">
          <Button 
            variant="destructive" 
            size="lg" 
            asChild 
            className="group font-semibold shadow-md shadow-destructive/10 transition-all duration-300 hover:shadow-lg h-12 px-6 w-full sm:w-auto"
          >
            <Link href="/products?filter=promo" className="gap-2">
              Ambil Promonya
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

      </div>
    </section>
  );
}