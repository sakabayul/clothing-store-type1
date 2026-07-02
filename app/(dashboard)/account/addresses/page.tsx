// app/(dashboard)/account/addresses/page.tsx
import { AccountSidebar } from '@/components/account/AccountSidebar';
import { AddressBookContent } from '@/components/account/AddressBookContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Buku Alamat | ZoraStudio',
  description: 'Kelola alamat pengiriman belanja baju Anda untuk kemudahan checkout instan.',
};

export default function AddressesPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl text-foreground bg-background">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Navigation Aside Layout */}
        <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24">
          <AccountSidebar currentMenu="addresses" />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 w-full space-y-6">
          <AddressBookContent />
        </main>

      </div>
    </div>
  );
}