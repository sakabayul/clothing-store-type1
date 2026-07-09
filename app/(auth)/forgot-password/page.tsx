'use client';

import * as React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, KeyRound, Mail, Loader2, CheckCircle2 } from 'lucide-react';

// Cukup import Input, Button, dan Separator yang sudah pasti ada
import { Button, Input, Separator } from '@/components/ui';

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = React.useTransition();
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [submittedEmail, setSubmittedEmail] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  function onSubmit(values: ForgotPasswordValues) {
    setIsLoading(async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setSubmittedEmail(values.email);
        setIsSubmitted(true);
      } catch (error) {
        console.error(error);
      }
    });
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 bg-background text-foreground select-none">
      <div className="w-full max-w-md bg-card rounded-2xl border border-border/60 p-6 sm:p-8 shadow-sm transition-all">
        
        {isSubmitted ? (
          <div className="space-y-6 text-center animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
            <div className="mx-auto p-3 rounded-full bg-emerald-500/10 text-emerald-600 w-fit">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight uppercase">Periksa Email Anda</h1>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Kami telah mengirimkan instruksi pengaturan ulang kata sandi ke <strong className="text-foreground font-semibold">{submittedEmail}</strong>.
              </p>
            </div>

            <Separator className="bg-border/60" />

            <div className="space-y-3">
              <Button 
                variant="outline" 
                onClick={() => setIsSubmitted(false)}
                className="w-full h-11 text-xs font-bold uppercase tracking-wider rounded-xl"
              >
                Gunakan Email Lain
              </Button>
              
              <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground text-xs gap-2 w-full h-10">
                <Link href="/login">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Kembali ke Halaman Login
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="space-y-2 text-center sm:text-left">
              <div className="mx-auto sm:mx-0 p-2.5 rounded-xl bg-primary/10 text-primary w-fit mb-2">
                <KeyRound className="h-5 w-5" aria-hidden="true" />
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground uppercase">
                Lupa Kata Sandi?
              </h1>
              <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                Masukkan email Anda yang terdaftar, kami akan mengirimkan tautan aman untuk membuat kata sandi baru.
              </p>
            </div>

            {/* MENGGUNAKAN FORM NATIVE HTML DENGAN REGISTER HOOK FORM */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Alamat Email
                </label>
                <div className="relative mt-2">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/80 pointer-events-none" />
                  <Input 
                    type="email" 
                    placeholder="nama@email.com" 
                    disabled={isLoading}
                    className={`pl-10 h-11 bg-background focus-visible:ring-primary/70 text-sm ${
                      errors.email ? 'border-destructive focus-visible:ring-destructive' : 'border-border/80'
                    }`}
                    {...register('email')} 
                  />
                </div>
                {/* Tampilan Pesan Eror Validasi */}
                {errors.email && (
                  <p className="text-xs font-semibold text-destructive mt-1 animate-in fade-in-10">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-11 text-xs font-bold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 transition-all duration-200 mt-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Mengirim Tautan...
                  </span>
                ) : (
                  'Kirim Instruksi Reset'
                )}
              </Button>
            </form>

            <Separator className="bg-border/60" />

            <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground text-xs font-semibold gap-2 w-full h-10">
              <Link href="/login" className="flex items-center justify-center gap-1.5">
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Halaman Login
              </Link>
            </Button>
          </div>
        )}

      </div>
    </main>
  );
}