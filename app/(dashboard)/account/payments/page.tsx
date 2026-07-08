import MainContent from '@/components/common/MainContent';

import type { Metadata } from 'next';
import { PaymentMethodsContent } from '@/components/account/payment/PaymentMethodsContent';


export const metadata: Metadata = {
  title: 'Metode Pembayaran | DWS Fashion',
  description: 'Kelola kartu kredit dan dompet digital yang tersimpan untuk checkout pakaian lebih cepat.',
};

export default function PaymentMethodsPage() {
  return (
    <MainContent>
      <PaymentMethodsContent />
    </MainContent>
  );
}
