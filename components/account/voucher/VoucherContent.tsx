'use client';

import { toast } from 'sonner';
import { Ticket } from 'lucide-react';
import { Voucher } from '@/types/voucher';
import { VoucherCardItem } from './VoucherCardItem';
import { VoucherClaimForm } from './VoucherClaimForm';
import { useState, useMemo } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui';

const vouchers: Voucher[] = [
  {
    id: "vouch_1",
    code: "ZORANEW2026",
    title: "Diskon Pengguna Baru",
    description: "Potongan harga khusus untuk koleksi pakaian formal dan gaun pesta.",
    type: "DISCOUNT",
    value: 50000,
    isPercentage: false,
    minSpend: 250000,
    expiredAt: "2026-08-31T23:59:59Z",
    isClaimed: true,
    isUsed: false
  },
  {
    id: "vouch_2",
    code: "FREESHIPZORA",
    title: "Gratis Ongkir Super Hemat",
    description: "Potongan biaya pengiriman kilat ke seluruh wilayah Indonesia tanpa batas berat.",
    type: "FREE_SHIPPING",
    value: 20000,
    isPercentage: false,
    minSpend: 150000,
    expiredAt: "2026-07-25T23:59:59Z",
    isClaimed: true,
    isUsed: false
  },
  {
    id: "vouch_3",
    code: "CASHBACKFEST",
    title: "Cashback Spesial Gajian 15%",
    description: "Dapatkan cashback berupa koin loyalitas yang bisa ditukarkan pada pembelian baju berikutnya.",
    type: "CASHBACK",
    value: 15,
    isPercentage: true,
    minSpend: 500000,
    maxDiscount: 75000,
    expiredAt: "2026-07-10T23:59:59Z",
    isClaimed: true,
    isUsed: false
  },
  {
    id: "vouch_4",
    code: "ZORAHOLIDAY",
    title: "Diskon Kilat Liburan Akhir Pekan",
    description: "Promo potongan harga seragam kemeja pantai dan aksesoris fashion.",
    type: "DISCOUNT",
    value: 100000,
    isPercentage: false,
    minSpend: 600000,
    expiredAt: "2026-06-01T23:59:59Z",
    isClaimed: true,
    isUsed: false
  }
];

export function VoucherContent() {
  const [activeTab, setActiveTab] = useState<string>('available');

  const handleClaimVoucherManual = (code: string) => {
    toast.success(`Voucher ${code} berhasil diklaim ke akun Anda!`);
    // Tambahkan logika mutasi data state / API terintegrasi di sini jika diperlukan
  };

  // FILTER ENGINE: Menghitung status kedaluwarsa secara berkala
  const filteredVouchers = useMemo(() => {
    const now = new Date();
    return vouchers.filter((vouch) => {
      const isExpired = new Date(vouch.expiredAt) < now;

      if (activeTab === 'available') return !vouch.isUsed && !isExpired;
      if (activeTab === 'used') return vouch.isUsed;
      if (activeTab === 'expired') return isExpired && !vouch.isUsed;

      return true;
    });
  }, [activeTab]);

  return (
    <div className="space-y-6 text-foreground bg-background">
      
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Voucher Saya</h1>
          <p className="text-xs sm:text-sm text-foreground">
            Gunakan voucher keuntungan ganda untuk menghemat total tagihan belanja fashion Anda.
          </p>
        </div>
      </div>

      {/* FORM KLAIM VOUCHER */}
      <VoucherClaimForm onClaim={handleClaimVoucherManual} />

      {/* FILTER TABS NAVIGATION */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full sm:w-[380px] px-2 py-6">
          <TabsTrigger value="available" className="text-xs font-bold p-4">Tersedia</TabsTrigger>
          <TabsTrigger value="used" className="text-xs font-bold p-4">Terpakai</TabsTrigger>
          <TabsTrigger value="expired" className="text-xs font-bold p-4">Expired</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* RENDERING ZONE */}
      {filteredVouchers.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border/80 rounded-xl bg-muted" role="status">
          <Ticket className="h-10 w-10 mx-auto text-muted-foreground mb-3" aria-hidden="true" />
          <p className="text-sm font-medium text-foreground">Tidak ada voucher dalam kategori ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVouchers.map((voucher) => (
            <VoucherCardItem 
              key={voucher.id} 
              voucher={voucher} 
              activeTab={activeTab} 
            />
          ))}
        </div>
      )}

    </div>
  );
}