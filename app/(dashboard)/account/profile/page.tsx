import { ProfileForm } from '@/components/account/profile/ProfileForm';
import type { Metadata } from 'next';

import MainContent from '@/components/common/MainContent';

export const metadata: Metadata = {
  title: 'Informasi Akun | ZoraStudio',
  description: 'Atur data diri, alamat pengiriman, dan keamanan akun Anda.',
};

export default function ProfilePage() {
  return (
    <MainContent>
      <div className="space-y-0.5 pb-6 border-b border-border/60">
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Informasi Akun</h1>
        <p className="text-xs sm:text-sm text-foreground">
          Perbarui data personal, alamat email, dan pengaturan keamanan password Anda di sini.
        </p>
      </div>

      <div className="pt-6">
        <ProfileForm />
      </div>
    </MainContent>
  );
}
