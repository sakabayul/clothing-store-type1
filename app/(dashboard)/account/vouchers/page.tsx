import type { Metadata } from 'next';
import { VoucherContent } from '@/components/account/voucher/VoucherContent';

import MainContent from '@/components/common/MainContent';

export const metadata: Metadata = {
  title: 'Voucher Saya | ZoraStudio',
  description: 'Lihat daftar voucher diskon, cashback, dan gratis ongkir yang tersedia untuk akun Anda.',
};

export default function VouchersPage() {
  return (
    <MainContent>
      <VoucherContent />
    </MainContent>
  );
}
