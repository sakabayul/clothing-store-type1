import type { Metadata } from 'next';
import { AccountSidebar } from '@/components/account/AccountSidebar';
import { PaymentMethodsContent } from '@/components/account/PaymentMethodsContent';

export const metadata: Metadata = {
  title: 'Metode Pembayaran | ZoraStudio',
  description: 'Kelola kartu kredit dan dompet digital yang tersimpan untuk checkout pakaian lebih cepat.',
};

export default function PaymentMethodsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl text-foreground bg-background">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Navigation Aside Layout */}
        <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24">
          <AccountSidebar currentMenu="payments" />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          <PaymentMethodsContent />
        </main>

      </div>
    </div>
  );
}