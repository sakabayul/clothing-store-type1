import { AccountSidebar } from '@/components/account/AccountSidebar';
import { ProfileForm } from '@/components/account/ProfileForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Informasi Akun | Toko Baju Profesional',
  description: 'Atur data diri, alamat pengiriman, dan keamanan akun Anda.',
};

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl text-foreground bg-background">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Navigation Aside (Sidebar) */}
        <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24">
          <AccountSidebar currentMenu="profile" />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 w-full bg-card border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="space-y-0.5 pb-6 border-b border-border/60">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Informasi Akun</h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light">
              Perbarui data personal, alamat email, dan pengaturan keamanan password Anda di sini.
            </p>
          </div>
          
          <div className="pt-6">
            <ProfileForm />
          </div>
        </main>

      </div>
    </div>
  );
}