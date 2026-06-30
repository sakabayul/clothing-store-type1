'use client';

import { useSearchParams } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { ContactHero } from '@/components/customer-service/contact-hero';
import { InfoTabs } from '@/components/customer-service/info-tabs';

export default function CustomerServicePage() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'faqs';

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl space-y-10 min-h-screen bg-background">
      {/* HEADER SECTION */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight uppercase sm:text-4xl text-foreground">
          Pusat Bantuan & Informasi
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground font-light">
          Temukan jawaban cepat seputar transaksi, kebijakan pengiriman, hingga panduan pengembalian barang produk kami.
        </p>
      </div>

      <ContactHero />
      <Separator className="bg-border/60" />
      <InfoTabs defaultTab={defaultTab} />
    </div>
  );
}