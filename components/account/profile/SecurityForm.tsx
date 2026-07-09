'use client';

import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { Button, Input, Label } from '@/components/ui';
import { securitySchema, type SecurityFormValues } from '@/schemas/personal.schema';


interface Props {
  email: string;
}


export function SecurityForm({email}: Props) {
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
        <Input
          type="email"
          value={email}
          readOnly
          autoComplete="username"
          hidden
        />
        <div className="space-y-2">
          <Label htmlFor="currentPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Kata Sandi Saat Ini
          </Label>
          <div className="relative">
            <Input
              id="currentPass"
              type={showCurrentPass ? 'text' : 'password'}
              placeholder="••••••••"
              {...register('currentPass')}
              autoComplete="current-password"
              className={`h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest ${errors.currentPass ? 'border-destructive' : ''}`}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowCurrentPass(!showCurrentPass)}
              className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground hover:bg-transparent"
            >
              {showCurrentPass ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              <span className="sr-only">{showCurrentPass ? 'Sembunyikan password' : 'Tampilkan password'}</span>
            </Button>
          </div>
          {errors.currentPass && <p className="text-xs font-medium text-destructive">{errors.currentPass.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Kata Sandi Baru */}
          <div className="space-y-2">
            <Label htmlFor="newPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Kata Sandi Baru
            </Label>
            <div className="relative">
              <Input
                id="newPass"
                type={showNewPass ? 'text' : 'password'}
                placeholder="••••••••"
                {...register('newPass')}
                autoComplete="new-password"
                className={`h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest ${errors.newPass ? 'border-destructive' : ''}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setShowNewPass(!showNewPass)}
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground hover:bg-transparent"
              >
                {showNewPass ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <span className="sr-only">{showNewPass ? 'Sembunyikan password' : 'Tampilkan password'}</span>
              </Button>
            </div>
            {errors.newPass && <p className="text-xs font-medium text-destructive">{errors.newPass.message}</p>}
          </div>

          {/* Konfirmasi Kata Sandi */}
          <div className="space-y-2">
            <Label htmlFor="confirmPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Konfirmasi Kata Sandi Baru
            </Label>
            <div className="relative">
              <Input
                id="confirmPass"
                type={showConfirmPass ? 'text' : 'password'}
                placeholder="••••••••"
                {...register('confirmPass')}
                autoComplete="new-password"
                className={`h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest ${errors.confirmPass ? 'border-destructive' : ''}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setShowConfirmPass(!showConfirmPass)}
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground hover:bg-transparent"
              >
                {showConfirmPass ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <span className="sr-only">{showConfirmPass ? 'Sembunyikan password' : 'Tampilkan password'}</span>
              </Button>
            </div>
            {errors.confirmPass && <p className="text-xs font-medium text-destructive">{errors.confirmPass.message}</p>}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            variant="outline"
            className="w-full sm:w-auto h-10 px-4 font-bold !text-sm uppercase tracking-wider border-border text-foreground hover:bg-muted"
          >
            {isSubmitting ? 'Memproses...' : 'Ubah Kata Sandi'}
          </Button>
        </div>
      </form>
    </div>
  );
}
