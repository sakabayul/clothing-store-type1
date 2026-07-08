export type PromotionVoucherType = 'DISCOUNT' | 'FREE_SHIPPING' | 'CASHBACK';

export interface PromotionVoucher {
  id: string;
  code: string; // Kode unik untuk klaim manual (misal: "DWSSUMMER")
  title: string;
  description: string;
  type: PromotionVoucherType ;
  value: number; // Nilai potongan (bisa nominal Rupiah atau persentase, e.g. 15 untuk 15%)
  isPercentage: boolean;
  minSpend: number; // Minimum belanja yang dibutuhkan
  maxDiscount?: number; // Batas maksimum potongan (khusus persentase)
  startAt?: string;
  expiredAt: string; // ISO Date String kedaluwarsa
  quota?: number;
  isClaimed: boolean; // Menandakan voucher sudah disimpan ke akun user
  isUsed: boolean;
  isActive?: boolean;
}