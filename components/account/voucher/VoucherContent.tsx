'use client';

import { toast } from 'sonner';
import { useUserVoucher } from '@/hooks/useVoucher';
import { Ticket, Loader2 } from 'lucide-react';
import { VoucherCardItem } from './VoucherCardItem';
import { VoucherClaimForm } from './VoucherClaimForm';
import { useState, useMemo } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui';


export function VoucherContent() {
  const { data: vouchers = [], isLoading } = useUserVoucher();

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
  }, [activeTab, vouchers]);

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
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-2 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs font-medium">Memuat pesanan...</p>
        </div>
      ) : filteredVouchers.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border/80 rounded-lg bg-muted" role="status">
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