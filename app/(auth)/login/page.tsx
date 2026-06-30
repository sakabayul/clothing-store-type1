import { LoginForm } from '@/components/auth/login-form';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
      
      {/* Container Lebar Maksimal untuk Pembungkus Form */}
      <div className="w-full max-w-md mx-auto space-y-6">
        
        {/* Logo/Brand Toko */}
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-primary">
            Toko Baju
          </Link>
        </div>

        {/* Form Card */}
        <LoginForm />

        {/* Footer Kecil (Syarat & Ketentuan) */}
        <p className="text-center text-xs text-muted-foreground px-4 leading-relaxed">
          Dengan melanjutkan, Anda menyetujui{' '}
          <Link href="/terms" className="underline hover:text-foreground font-medium">
            Syarat Layanan
          </Link>{' '}
          dan{' '}
          <Link href="/privacy" className="underline hover:text-foreground font-medium">
            Kebijakan Privasi
          </Link>{' '}
          kami.
        </p>
      </div>

    </div>
  );
}