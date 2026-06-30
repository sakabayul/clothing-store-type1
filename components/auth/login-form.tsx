'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { FaGoogle, FaFacebook } from 'react-icons/fa';

import {
  Button,
  Input,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { loginSchema, type LoginInput } from '@/schemas/login.schema';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Inisialisasi React Hook Form standar
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      // Integrasikan dengan fungsi login/API auth Anda di sini
      console.log('Login Data:', data);
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulasi API
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full border border-border bg-card text-card-foreground shadow-lg rounded-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold tracking-tight text-foreground text-center">
          Selamat Datang Kembali
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Masukkan email Anda untuk masuk ke akun Toko Baju
        </CardDescription>
      </CardHeader>
      
      <CardContent className="grid gap-4">
        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" type="button" disabled={isLoading} className="w-full border-border bg-background text-foreground hover:bg-accent font-medium">
            <FaGoogle className="mr-2 h-4 w-4 text-destructive" />
            Google
          </Button>
          <Button variant="outline" type="button" disabled={isLoading} className="w-full border-border bg-background text-foreground hover:bg-accent font-medium">
            <FaFacebook className="mr-2 h-4 w-4 text-blue-600" />
            Facebook
          </Button>
        </div>

        {/* Divider */}
        <div className="relative my-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground font-medium">
              Atau lanjutkan dengan
            </span>
          </div>
        </div>

        {/* Form HTML Native Terintegrasi React Hook Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Field Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-foreground block">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="nama@contoh.com"
              disabled={isLoading}
              {...register('email')} // 👈 Registrasi field manual tanpa wrapper Shadcn
              className={`border-border bg-background text-foreground focus-visible:ring-primary h-10 rounded-lg ${
                errors.email ? 'border-destructive focus-visible:ring-destructive' : ''
              }`}
            />
            {errors.email && (
              <p className="text-destructive font-medium text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Field Password */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-semibold text-foreground block">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Lupa password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                disabled={isLoading}
                {...register('password')} // 👈 Registrasi field manual
                className={`border-border bg-background text-foreground focus-visible:ring-primary h-10 pr-10 rounded-lg ${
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
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                <span className="sr-only">
                  {showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                </span>
              </Button>
            </div>
            {errors.password && (
              <p className="text-destructive font-medium text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 font-bold text-sm bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 rounded-xl transition-all duration-200 mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Memproses Masuk...
              </>
            ) : (
              'Masuk ke Akun'
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-wrap justify-center text-sm text-muted-foreground pt-2">
        Belum punya akun?{' '}
        <Link href="/register" className="ml-1 font-bold text-primary hover:underline">
          Daftar Sekarang
        </Link>
      </CardFooter>
    </Card>
  );
}