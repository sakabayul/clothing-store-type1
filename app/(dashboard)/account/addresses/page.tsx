import type { Metadata } from 'next';
import { AddressBookContent } from '@/components/account/address/AddressBookContent';

import MainContent from '@/components/common/MainContent';

export const metadata: Metadata = {
  title: 'Buku Alamat | ZoraStudio',
  description: 'Kelola alamat pengiriman belanja baju Anda untuk kemudahan checkout instan.',
};

export default function AddressesPage() {
  return (
    <MainContent>
      <AddressBookContent />
    </MainContent>
  );
}
