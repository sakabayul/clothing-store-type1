'use client';

import { toast } from 'sonner';
import { useState } from 'react';
import { Badge, Card } from '@/components/ui';
import { PromotionVoucher, PromotionVoucherType  } from '@/models/voucher.model';
import { Truck, Percent, Coins, Calendar, Copy, Check, AlertCircle } from 'lucide-react';


interface VoucherCardItemProps {
  voucher: PromotionVoucher;
  activeTab: string;
}

// Format Rupiah Terisolasi
const formatIDR = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

// Config Resolver Berdasarkan Tipe Finansial Voucher
const getVoucherConfig = (type: PromotionVoucherType ) => {
  switch (type) {
    case 'FREE_SHIPPING':
      return { icon: Truck, label: 'Ongkir', bgClass: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' };
    case 'CASHBACK':
      return { icon: Coins, label: 'Cashback', bgClass: 'bg-amber-500/10 text-amber-600 border-amber-500/20' };
    case 'DISCOUNT':
    default:
      return { icon: Percent, label: 'Diskon', bgClass: 'bg-blue-500/10 text-blue-600 border-blue-500/20' };
  }
};

export function VoucherCardItem({ voucher, activeTab }: VoucherCardItemProps) {
  const [isCopied, setIsCopied] = useState(false);
  
  const config = getVoucherConfig(voucher.type);
  const IconComponent = config.icon;
  const isInactive = activeTab !== 'available';

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(voucher.code);
      setIsCopied(true);
      toast.success(`Kode voucher ${voucher.code} berhasil disimpan.`);
      setTimeout(() => setIsCopied(false), 1500);
    } catch {
      toast.error('Gagal menyalin kode voucher.');
    }
  };

  return (
    <Card 
      className={`pb-0 border overflow-hidden bg-card flex transition-all relative shadow-sm hover:shadow-md ${
        isInactive ? 'opacity-60 saturate-50 border-border/40' : 'border-border/60 hover:border-border/100'
      }`}
    >
      {/* SISI KIRI KUPON: Visual Badge Identitas */}
      <div className={`w-24 sm:w-28 flex flex-col items-center justify-center border-r border-dashed border-border p-4 text-center ${config.bgClass} relative shrink-0`}>
        <IconComponent className="h-6 w-6 mb-1.5" aria-hidden="true" />
        <span className="text-xs font-black tracking-tighter uppercase leading-none">
          {config.label}
        </span>
        <span className="text-lg font-black tracking-tight mt-0.5 leading-none">
          {voucher.isPercentage ? `${voucher.value}%` : voucher.value >= 1000 ? `${voucher.value / 1000}k` : voucher.value}
        </span>

        {/* Efek Bulatan Lubang Gunting Tiket Atas & Bawah */}
        <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-background border border-border" aria-hidden="true" />
        <div className="absolute -bottom-2 -right-2 h-4 w-4 rounded-full bg-background border border-border" aria-hidden="true" />
      </div>

      {/* SISI KANAN KUPON: Info Deskripsi Rinci */}
      <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-foreground truncate max-w-[150px] sm:max-w-[220px]">
              {voucher.title}
            </h3>
            
            {!isInactive && (
              <button 
                onClick={handleCopyCode}
                className="cursor-pointer text-[10px] font-mono font-bold bg-muted hover:bg-muted/80 text-muted-foreground border border-border/80 px-2 py-0.5 flex items-center gap-1 transition-colors group shrink-0"
                aria-label={`Salin kode promo ${voucher.code}`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-2.5 w-2.5 text-emerald-500" />
                    <span>Salin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-2.5 w-2.5 text-foreground group-hover:text-foreground" />
                    <span>{voucher.code}</span>
                  </>
                )}
              </button>
            )}
          </div>
          <p className="text-xs text-foreground line-clamp-2 leading-relaxed">
            {voucher.description}
          </p>
        </div>

        {/* SISI BAWAH KARTU: Tanda Proteksi Minimum Pembelian & Tanggal */}
        <div className="pt-3 border-t border-border/40 flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <div className="text-muted-foreground space-y-0.5 font-medium">
            <p>Min. Belanja: <span className="font-bold text-foreground">{formatIDR(voucher.minSpend)}</span></p>
            {voucher.maxDiscount && (
              <p>Maks. Potongan: <span className="font-bold text-foreground">{formatIDR(voucher.maxDiscount)}</span></p>
            )}
          </div>
          
          {/* Tanggal Kedaluwarsa */}
          <div className="flex items-center gap-1 text-foreground">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            <span>
              {new Date(voucher.expiredAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      {/* Overlap Info Kondisi Ban Jika Voucher Sudah Hangus/Terpakai */}
      {activeTab === 'used' && (
        <Badge variant="secondary" className="absolute top-2 right-2 text-[9px] font-bold uppercase bg-muted text-muted-foreground border-transparent">
          Terpakai
        </Badge>
      )}
      {activeTab === 'expired' && (
        <Badge variant="destructive" className="absolute top-2 right-2 text-[9px] font-bold uppercase bg-destructive/10 text-destructive border-transparent gap-1">
          <AlertCircle className="h-2.5 w-2.5" /> Expired
        </Badge>
      )}
    </Card>
  );
}