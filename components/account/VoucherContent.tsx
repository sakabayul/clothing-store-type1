'use client';

import { useState, useMemo } from 'react';
import { Voucher, VoucherType } from '@/types/voucher';
import { Badge, Button, Card, CardContent, Tabs, TabsList, TabsTrigger, Input } from '@/components/ui';
import { Ticket, Truck, Percent, Coins, Calendar, Copy, Check, Search, AlertCircle } from 'lucide-react';

const DUMMY_VOUCHERS: Voucher[] = [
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
    expiredAt: "2026-06-01T23:59:59Z", // Masa lalu (Expired)
    isClaimed: true,
    isUsed: false
  }
];

export function VoucherContent() {
  const [vouchers] = useState<Voucher[]>(DUMMY_VOUCHERS);
  const [activeTab, setActiveTab] = useState<string>('available');
  const [claimCode, setClaimCode] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Helper Format Rupiah
  const formatIDR = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Icon & Style Resolver Berdasarkan Tipe Voucher
  const getVoucherConfig = (type: VoucherType) => {
    switch (type) {
      case 'FREE_SHIPPING':
        return { icon: Truck, bgClass: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' };
      case 'CASHBACK':
        return { icon: Coins, bgClass: 'bg-amber-500/10 text-amber-600 border-amber-500/20' };
      case 'DISCOUNT':
      default:
        return { icon: Percent, bgClass: 'bg-blue-500/10 text-blue-600 border-blue-500/20' };
    }
  };

  // Menyalin Kode Voucher ke Clipboard
  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // 💥 FILTER ENGINE: Menghitung status kedaluwarsa secara real-time
  const filteredVouchers = useMemo(() => {
    const now = new Date();
    return vouchers.filter(vouch => {
      const isExpired = new Date(vouch.expiredAt) < now;
      
      if (activeTab === 'available') return !vouch.isUsed && !isExpired;
      if (activeTab === 'used') return vouch.isUsed;
      if (activeTab === 'expired') return isExpired && !vouch.isUsed;
      
      return true;
    });
  }, [vouchers, activeTab]);

  return (
    <div className="space-y-6 text-foreground bg-background">
      
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border/60">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Voucher Saya</h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-light">
            Gunakan voucher keuntungan ganda untuk menghemat total tagihan belanja fashion Anda.
          </p>
        </div>
      </div>

      {/* BOX FORM KLAIM VOUCHER MANUAL */}
      <Card className="border border-border/60 rounded-2xl bg-card shadow-xs">
        <CardContent className="p-4 sm:p-5 space-y-3">
          <label htmlFor="claim-code" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Punya Kode Voucher Khusus?</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                id="claim-code"
                placeholder="Masukkan kode promo (Contoh: ZORASUMMER)" 
                value={claimCode}
                onChange={(e) => setClaimCode(e.target.value.toUpperCase())}
                className="pl-10 h-11 rounded-xl border-border/80 text-sm uppercase font-mono tracking-wider focus-visible:ring-primary/20"
              />
            </div>
            <Button size="sm" className="h-11 px-5 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shrink-0">
              Klaim
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* FILTER TABS */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 bg-muted/60 p-1 rounded-xl w-full sm:w-[380px] h-10">
          <TabsTrigger value="available" className="text-xs font-semibold rounded-lg">Tersedia</TabsTrigger>
          <TabsTrigger value="used" className="text-xs font-semibold rounded-lg">Terpakai</TabsTrigger>
          <TabsTrigger value="expired" className="text-xs font-semibold rounded-lg">Kedaluwarsa</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* RENDER LIST KARTU VOUCHER (Desain Kupon Sobek Kuping) */}
      {filteredVouchers.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border/80 rounded-2xl bg-muted/10">
          <Ticket className="h-10 w-10 mx-auto text-muted-foreground/60 mb-3" />
          <p className="text-sm font-medium text-muted-foreground">Tidak ada voucher dalam kategori ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVouchers.map((voucher) => {
            const config = getVoucherConfig(voucher.type);
            const IconComponent = config.icon;
            const isInactive = activeTab !== 'available';

            return (
              <Card 
                key={voucher.id} 
                className={`border rounded-2xl overflow-hidden bg-card flex transition-all relative ${
                  isInactive ? 'opacity-60 saturate-50 border-border/40' : 'border-border/60 hover:border-border/100 shadow-xs'
                }`}
              >
                {/* SISI KIRI KUPON: Visual Badge Identitas */}
                <div className={`w-24 sm:w-28 flex flex-col items-center justify-center border-r border-dashed border-border p-4 text-center ${config.bgClass} relative shrink-0`}>
                  <IconComponent className="h-6 w-6 mb-1.5" />
                  <span className="text-xs font-black tracking-tighter uppercase leading-none">
                    {voucher.type === 'FREE_SHIPPING' ? 'Ongkir' : voucher.type === 'CASHBACK' ? 'Cashback' : 'Diskon'}
                  </span>
                  <span className="text-lg font-black tracking-tight mt-0.5 leading-none">
                    {voucher.isPercentage ? `${voucher.value}%` : voucher.value >= 1000 ? `${voucher.value / 1000}k` : voucher.value}
                  </span>

                  {/* Efek Bulatan Lubang Gunting Tiket Atas & Bawah */}
                  <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-background border border-border" />
                  <div className="absolute -bottom-2 -right-2 h-4 w-4 rounded-full bg-background border border-border" />
                </div>

                {/* SISI KANAN KUPON: Info Deskripsi Rinci */}
                <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-foreground truncate max-w-[150px] sm:max-w-[180px]">
                        {voucher.title}
                      </h3>
                      {!isInactive && (
                        <button 
                          onClick={() => handleCopyCode(voucher.id, voucher.code)}
                          className="text-[10px] font-mono font-bold bg-muted hover:bg-muted/80 text-muted-foreground border border-border/80 px-2 py-0.5 rounded flex items-center gap-1 transition-colors group shrink-0"
                        >
                          {copiedId === voucher.id ? (
                            <>
                              <Check className="h-2.5 w-2.5 text-emerald-500" />
                              <span>Salin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-2.5 w-2.5 text-muted-foreground/80 group-hover:text-foreground" />
                              <span>{voucher.code}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground font-light line-clamp-2 leading-relaxed">
                      {voucher.description}
                    </p>
                  </div>

                  {/* SISI BAWAH KARTU: Tanda Proteksi Minimum Pembelian & Tanggal */}
                  <div className="pt-3 border-t border-border/40 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <div className="text-muted-foreground font-light space-y-0.5">
                      <p>Min. Belanja: <span className="font-bold text-foreground">{formatIDR(voucher.minSpend)}</span></p>
                      {voucher.maxDiscount && (
                        <p>Maks. Potongan: <span className="font-bold text-foreground">{formatIDR(voucher.maxDiscount)}</span></p>
                      )}
                    </div>
                    
                    {/* Badge Kadaluwarsa */}
                    <div className="flex items-center gap-1 text-muted-foreground font-medium">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {new Date(voucher.expiredAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Overlap Info Kondisi Ban Jika Voucher Sudah Hangus/Terpakai */}
                {activeTab === 'used' && (
                  <Badge variant="secondary" className="absolute top-2 right-2 text-[9px] font-bold uppercase rounded bg-muted text-muted-foreground border-transparent">Terpakai</Badge>
                )}
                {activeTab === 'expired' && (
                  <Badge variant="destructive" className="absolute top-2 right-2 text-[9px] font-bold uppercase rounded bg-destructive/10 text-destructive border-transparent gap-1">
                    <AlertCircle className="h-2.5 w-2.5" /> Expired
                  </Badge>
                )}

              </Card>
            );
          })}
        </div>
      )}

    </div>
  );
}