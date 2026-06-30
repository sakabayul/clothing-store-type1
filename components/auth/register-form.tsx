'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, User, Eye, EyeOff, Loader2, UserPlus } from 'lucide-react';
import { FaGoogle, FaFacebook } from 'react-icons/fa';

import { registerSchema, type RegisterFormValues } from '@/schemas/register.schema';
import { 
  Button, 
  Card, 
  CardContent, 
  CardDescription,
  CardFooter,
  CardHeader, 
  CardTitle, 
  Input, 
  Label 
} from '@/components/ui';

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(data: RegisterFormValues) {
    setIsLoading(true);
    try {
      console.log('Register Data:', data);
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulasi API kirim data
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md border border-border bg-card text-card-foreground shadow-lg rounded-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold tracking-tight text-foreground text-center">
          Buat Akun Baru
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Daftar sekarang untuk mulai berbelanja pakaian fashion terbaik
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4">
        {/* Tombol Registrasi Sosial Terintegrasi (Standard E-Commerce) */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" type="button" disabled={isLoading} className="w-full border-border bg-background text-foreground hover:bg-accent font-medium rounded-lg">
            <FaGoogle className="mr-2 h-4 w-4 text-destructive" />
            Google
          </Button>
          <Button variant="outline" type="button" disabled={isLoading} className="w-full border-border bg-background text-foreground hover:bg-accent font-medium rounded-lg">
            <FaFacebook className="mr-2 h-4 w-4 text-blue-600" />
            Facebook
          </Button>
        </div>

        {/* Pembatas Garis */}
        <div className="relative my-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground font-medium">
              Atau isi data manual
            </span>
          </div>
        </div>

        {/* Form Formulir Utama */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Field: Nama Lengkap */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-foreground font-semibold">Nama Lengkap</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                id="fullName"
                disabled={isLoading}
                placeholder="Masukkan nama lengkap Anda" 
                {...register('fullName')} 
                className={`pl-10 border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                  errors.fullName ? 'border-destructive focus-visible:ring-destructive' : ''
                }`}
              />
            </div>
            {errors.fullName && (
              <p className="text-destructive font-medium text-xs mt-1">{errors.fullName.message}</p>
            )}
          </div>

          {/* Field: Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-semibold">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                id="email"
                type="email"
                disabled={isLoading}
                placeholder="nama@contoh.com" 
                {...register('email')} 
                className={`pl-10 border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                  errors.email ? 'border-destructive focus-visible:ring-destructive' : ''
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-destructive font-medium text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Field: Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-foreground font-semibold">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                id="password"
                type={showPassword ? 'text' : 'password'} 
                disabled={isLoading}
                placeholder="••••••••"
                {...register('password')} 
                className={`pl-10 pr-10 border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                  errors.password ? 'border-destructive focus-visible:ring-destructive' : ''
                }`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isLoading}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground hover:bg-transparent"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span className="sr-only">Toggle Password</span>
              </Button>
            </div>
            {errors.password && (
              <p className="text-destructive font-medium text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Field: Konfirmasi Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-foreground font-semibold">Konfirmasi Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'} 
                disabled={isLoading}
                placeholder="••••••••"
                {...register('confirmPassword')} 
                className={`pl-10 pr-10 border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                  errors.confirmPassword ? 'border-destructive focus-visible:ring-destructive' : ''
                }`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isLoading}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground hover:bg-transparent"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span className="sr-only">Toggle Konfirmasi Password</span>
              </Button>
            </div>
            {errors.confirmPassword && (
              <p className="text-destructive font-medium text-xs mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Tombol Submit Utama */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 font-bold text-sm bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 rounded-xl transition-all duration-200 mt-2 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Mendaftarkan Akun...
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Daftar Sekarang
              </>
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-wrap justify-center text-sm text-muted-foreground pt-2 pb-6">
        Sudah memiliki akun?{' '}
        <Link href="/login" className="ml-1 font-bold text-primary hover:underline">
          Masuk di sini
        </Link>
      </CardFooter>
    </Card>
  );
}