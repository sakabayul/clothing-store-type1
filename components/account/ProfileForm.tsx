'use client';

import React, { useState } from 'react';
import { Save, ShieldCheck } from 'lucide-react';
import { RiEyeLine, RiEyeOffLine } from 'react-icons/ri';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

// 1. DATA STRUCTURE DEFINITION (PRODUCTION BUILD READY)
interface UserProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  genderPreference: 'men' | 'women';
  sizePreference: 's' | 'm' | 'l' | 'xl';
}

export function ProfileForm() {
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Password Visibility States
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // Dummy State Model Terstruktur (Sama persis dengan skema API database)
  const [profileData, setProfileData] = useState<UserProfileData>({
    firstName: "Alex",
    lastName: "Morgan",
    email: "alex.morgan@email.com",
    phone: "081234567890",
    genderPreference: "men",
    sizePreference: "l"
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    // Masuk ke API Endpoint PATCH/PUT /api/user/profile
    setTimeout(() => setIsSavingProfile(false), 800);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingPassword(true);
    // Masuk ke API Endpoint POST /api/user/change-password
    setTimeout(() => setIsUpdatingPassword(false), 800);
  };

  return (
    <div className="space-y-8 text-foreground bg-background">
      
      {/* =========================================================================
          1. DATA PERSONAL SECTION
          ========================================================================= */}
      <form onSubmit={handleSaveProfile} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Depan</Label>
            <Input 
              id="firstName" 
              value={profileData.firstName} 
              onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
              className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Belakang</Label>
            <Input 
              id="lastName" 
              value={profileData.lastName} 
              onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
              className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" 
              required 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Alamat Email</Label>
            <Input 
              id="email" 
              type="email" 
              value={profileData.email} 
              onChange={(e) => setProfileData({...profileData, email: e.target.value})}
              className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor Telepon</Label>
            <Input 
              id="phone" 
              type="tel" 
              value={profileData.phone} 
              onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
              className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" 
              required 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="gender" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Preferensi Gaya Belanja</Label>
            <Select 
              value={profileData.genderPreference} 
              onValueChange={(val: 'men' | 'women') => setProfileData({...profileData, genderPreference: val})}
            >
              <SelectTrigger id="gender" className="h-11 rounded-xl border-border/80 text-sm">
                <SelectValue placeholder="Pilih gaya" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="men" className="text-sm">Koleksi Pria (Men)</SelectItem>
                <SelectItem value="women" className="text-sm">Koleksi Wanita (Women)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sizePreference" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Ukuran Pakaian Anda (Opsional)</Label>
            <Select 
              value={profileData.sizePreference} 
              onValueChange={(val: 's' | 'm' | 'l' | 'xl') => setProfileData({...profileData, sizePreference: val})}
            >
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
          <Button type="submit" disabled={isSavingProfile} className="w-full sm:w-auto h-11 px-6 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
            <Save className="h-4 w-4 mr-2" />
            {isSavingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>
      </form>

      <Separator className="bg-border/60" />

      {/* =========================================================================
          2. SECURITY SECTION (PASSWORD MODIFICATION)
          ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <h3 className="text-base font-bold tracking-tight">Keamanan & Kata Sandi</h3>
        </div>

        <form onSubmit={handleUpdatePassword} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="currentPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kata Sandi Saat Ini</Label>
            <div className="relative">
              <Input 
                id="currentPass" 
                type={showCurrentPass ? "text" : "password"} 
                placeholder="••••••••" 
                className="rounded-xl h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest" 
                required
              />
              <button 
                type="button" 
                onClick={() => setShowCurrentPass(!showCurrentPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showCurrentPass ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="newPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kata Sandi Baru</Label>
              <div className="relative">
                <Input 
                  id="newPass" 
                  type={showNewPass ? "text" : "password"} 
                  placeholder="Minimal 8 karakter" 
                  className="rounded-xl h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest" 
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowNewPass(!showNewPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showNewPass ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPass" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Konfirmasi Kata Sandi Baru</Label>
              <div className="relative">
                <Input 
                  id="confirmPass" 
                  type={showConfirmPass ? "text" : "password"} 
                  placeholder="Ulangi kata sandi baru" 
                  className="rounded-xl h-11 pr-10 border-border/80 text-sm focus-visible:ring-primary/20 font-mono tracking-widest" 
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPass ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={isUpdatingPassword} variant="outline" className="w-full sm:w-auto h-11 px-6 rounded-xl font-bold text-xs uppercase tracking-wider border-border text-muted-foreground hover:text-foreground">
              {isUpdatingPassword ? 'Memproses...' : 'Ubah Kata Sandi'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}