'use client';

import React, { useState } from 'react';
import { Save, ShieldCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

export function ProfileForm() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulasi API saving data dummy
    setTimeout(() => setIsLoading(false), 800);
  };

  return (
    <div className="space-y-8">
      {/* 1. DATA PERSONAL SECTION */}
      <form onSubmit={handleSaveProfile} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Depan</Label>
            <Input id="firstName" defaultValue="Alex" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Belakang</Label>
            <Input id="lastName" defaultValue="Morgan" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Alamat Email</Label>
            <Input id="email" type="email" defaultValue="alex.morgan@email.com" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor Telepon</Label>
            <Input id="phone" type="tel" defaultValue="081234567890" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Fitur Operasional Spesifik Fesyen: Preferensi Gender Belanja */}
          <div className="space-y-2">
            <Label htmlFor="gender" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Preferensi Gaya Belanja</Label>
            <Select defaultValue="men">
              <SelectTrigger id="gender" className="h-11 rounded-xl border-border/80 text-sm">
                <SelectValue placeholder="Pilih gaya" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="men" className="text-sm">Koleksi Pria (Men)</SelectItem>
                <SelectItem value="women" className="text-sm">Koleksi Wanita (Women)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {/* Fitur Operasional Spesifik Fesyen: Ukuran Baju */}
          <div className="space-y-2">
            <Label htmlFor="sizePreference" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Ukuran Pakaian Anda (Opsional)</Label>
            <Select defaultValue="l">
              <SelectTrigger id="sizePreference" className="h-11 rounded-xl border-border/80 text-sm">
                <SelectValue placeholder="Pilih ukuran dominan" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="s" className="text-sm">S (Small)</SelectItem>
                <SelectItem value="m" className="text-sm">M (Medium)</SelectItem>
                <SelectItem value="l" className="text-sm">L (Large)</SelectItem>
                <SelectItem value="xl" className="text-sm">XL (Extra Large)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto h-11 px-6 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
            <Save className="h-4 w-4 mr-2" />
            {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>
      </form>

      <Separator className="bg-border/60" />

      {/* 2. SECURITY SECTION (PASSWORD MODIFICATION) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <h3 className="text-base font-bold tracking-tight">Keamanan & Kata Sandi</h3>
        </div>

        <form className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="currentPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kata Sandi Saat Ini</Label>
            <Input id="currentPass" type="password" placeholder="••••••••" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="newPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kata Sandi Baru</Label>
              <Input id="newPass" type="password" placeholder="Minimal 8 karakter" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Konfirmasi Kata Sandi Baru</Label>
              <Input id="confirmPass" type="password" placeholder="Ulangi kata sandi baru" className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button type="button" variant="outline" className="w-full sm:w-auto h-11 px-6 rounded-xl font-bold text-xs uppercase tracking-wider border-border text-muted-foreground hover:text-foreground">
              Ubah Kata Sandi
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}