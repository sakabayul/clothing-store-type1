'use client';

import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck } from 'lucide-react';
import { Button, Input, Label } from '@/components/ui';
import { RiEyeLine, RiEyeOffLine } from 'react-icons/ri';
import { securitySchema, type SecurityFormValues } from '@/schemas/personal.schema';


export function SecurityForm() {
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SecurityFormValues>({
    resolver: zodResolver(securitySchema),
  });

  const onSubmit = async (data: SecurityFormValues) => {
    // Kirim payload terverifikasi ke API Endpoint POST /api/user/change-password
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log('Payload Data Sandi:', { currentPass: data.currentPass, newPass: data.newPass });
    
    toast.success('Berhasil memperbarui kata sandi.');
    reset(); // Kosongkan form setelah sukses
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-primary" />
        <h3 className="text-base font-bold tracking-tight">Keamanan & Kata Sandi</h3>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Kata Sandi Saat Ini */}
        <div className="space-y-2">
          <Label htmlFor="currentPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kata Sandi Saat Ini</Label>
          <div className="relative">
            <Input 
              id="currentPass" 
              type={showCurrentPass ? "text" : "password"} 
              placeholder="••••••••" 
              {...register('currentPass')}
              className={`h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest ${errors.currentPass ? 'border-destructive' : ''}`} 
            />
            <button 
              type="button" 
              onClick={() => setShowCurrentPass(!showCurrentPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showCurrentPass ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            >
              {showCurrentPass ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
            </button>
          </div>
          {errors.currentPass && <p className="text-xs font-medium text-destructive">{errors.currentPass.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Kata Sandi Baru */}
          <div className="space-y-2">
            <Label htmlFor="newPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kata Sandi Baru</Label>
            <div className="relative">
              <Input 
                id="newPass" 
                type={showNewPass ? "text" : "password"} 
                placeholder="Minimal 8 karakter" 
                {...register('newPass')}
                className={`h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest ${errors.newPass ? 'border-destructive' : ''}`} 
              />
              <button 
                type="button" 
                onClick={() => setShowNewPass(!showNewPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showNewPass ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              >
                {showNewPass ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
              </button>
            </div>
            {errors.newPass && <p className="text-xs font-medium text-destructive">{errors.newPass.message}</p>}
          </div>
          
          {/* Konfirmasi Kata Sandi */}
          <div className="space-y-2">
            <Label htmlFor="confirmPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Konfirmasi Kata Sandi Baru</Label>
            <div className="relative">
              <Input 
                id="confirmPass" 
                type={showConfirmPass ? "text" : "password"} 
                placeholder="Ulangi kata sandi baru" 
                {...register('confirmPass')}
                className={`h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest ${errors.confirmPass ? 'border-destructive' : ''}`} 
              />
              <button 
                type="button" 
                onClick={() => setShowConfirmPass(!showConfirmPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showConfirmPass ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              >
                {showConfirmPass ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmPass && <p className="text-xs font-medium text-destructive">{errors.confirmPass.message}</p>}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isSubmitting} variant="outline" className="w-full sm:w-auto h-10 px-4 font-bold !text-sm uppercase tracking-wider border-border text-foreground hover:bg-muted">
            {isSubmitting ? 'Memproses...' : 'Ubah Kata Sandi'}
          </Button>
        </div>
      </form>
    </div>
  );
}