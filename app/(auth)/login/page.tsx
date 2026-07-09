import Link from 'next/link';

import { Shirt } from 'lucide-react';
import { LoginForm } from '@/components/auth/login-form';
import type { Metadata } from 'next';


export const metadata: Metadata = {
  title: 'Login | DWS Fashion',
  description: 'Kelola alamat pengiriman belanja baju Anda untuk kemudahan checkout instan.',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      
      {/* Container Lebar Maksimal untuk Pembungkus Form */}
      <div className="w-full max-w-md mx-auto space-y-6">
        
        {/* Logo/Brand Toko */}
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <Shirt className="h-5 w-5" />
            </div>
            <span className="font-black text-lg tracking-tight uppercase">
              DWS<span className="text-primary"> FASHION</span>
            </span>
          </Link>
        </div>

        {/* Form Card */}
        <LoginForm />

        {/* Footer Kecil (Syarat & Ketentuan) */}
        <p className="text-center text-xs text-muted-foreground px-4 leading-relaxed">
          Dengan melanjutkan, Anda menyetujui{' '}
          <Link href="/info?tab=terms" className="underline hover:text-foreground font-medium">
            Syarat Layanan
          </Link>{' '}
          dan{' '}
          <Link href="/info?tab=privacy" className="underline hover:text-foreground font-medium">
            Kebijakan Privasi
          </Link>{' '}
          kami.
        </p>
      </div>

    </div>
  );
}