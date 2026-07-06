'use client';


import { Save } from 'lucide-react';
import { toast } from 'sonner';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { personalInfoSchema, type PersonalInfoFormValues } from '@/schemas/personal.schema';
import { Button, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';


interface PersonalInfoFormProps {
  initialData: PersonalInfoFormValues;
}

export function PersonalInfoForm({ initialData }: PersonalInfoFormProps) {
  // REACT HOOK FORM INTEGRATION WITH ZOD RESOLVER
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: initialData,
  });

  // Watch values untuk komponen Radix/Shadcn Select agar tersinkronisasi
  const genderValue = useWatch({ control, name: "genderPreference" });
  const sizeValue = useWatch({ control, name: "sizePreference" });

  const onSubmit = async (data: PersonalInfoFormValues) => {
    // Simulasi pengiriman data bersih ke API Endpoint PATCH/PUT /api/user/profile
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log('Payload Data Personal:', data);
    toast.success('Berhasil menyimpan informasi profil.');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Nama Depan */}
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Depan</Label>
          <Input 
            id="firstName" 
            {...register('firstName')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.firstName ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.firstName && <p className="text-xs font-medium text-destructive">{errors.firstName.message}</p>}
        </div>
        
        {/* Nama Belakang */}
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Belakang</Label>
          <Input 
            id="lastName" 
            {...register('lastName')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.lastName ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.lastName && <p className="text-xs font-medium text-destructive">{errors.lastName.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Alamat Email</Label>
          <Input 
            id="email" 
            type="email" 
            {...register('email')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.email ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.email && <p className="text-xs font-medium text-destructive">{errors.email.message}</p>}
        </div>

        {/* Nomor Telepon */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor Telepon</Label>
          <Input 
            id="phone" 
            type="tel" 
            {...register('phone')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.phone ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.phone && <p className="text-xs font-medium text-destructive">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Preferensi Gaya */}
        <div className="space-y-2">
          <Label htmlFor="gender" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Preferensi Gaya Belanja</Label>
          <Select 
            value={genderValue} 
            onValueChange={(val: 'men' | 'women') => setValue('genderPreference', val, { shouldValidate: true })}
          >
            <SelectTrigger id="gender" className={`h-11 border-border/80 text-sm ${errors.genderPreference ? 'border-destructive' : ''}`}>
              <SelectValue placeholder="Pilih gaya" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="men" className="text-sm">Koleksi Pria (Men)</SelectItem>
              <SelectItem value="women" className="text-sm">Koleksi Wanita (Women)</SelectItem>
            </SelectContent>
          </Select>
          {errors.genderPreference && <p className="text-xs font-medium text-destructive">{errors.genderPreference.message}</p>}
        </div>

        {/* Preferensi Ukuran */}
        <div className="space-y-2">
          <Label htmlFor="sizePreference" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Ukuran Pakaian Anda (Opsional)</Label>
          <Select 
            value={sizeValue} 
            onValueChange={(val: 's' | 'm' | 'l' | 'xl') => setValue('sizePreference', val, { shouldValidate: true })}
          >
            <SelectTrigger id="sizePreference" className={`h-11 border-border/80 text-sm ${errors.sizePreference ? 'border-destructive' : ''}`}>
              <SelectValue placeholder="Pilih ukuran dominan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="s" className="text-sm">S (Small)</SelectItem>
              <SelectItem value="m" className="text-sm">M (Medium)</SelectItem>
              <SelectItem value="l" className="text-sm">L (Large)</SelectItem>
              <SelectItem value="xl" className="text-sm">XL (Extra Large)</SelectItem>
            </SelectContent>
          </Select>
          {errors.sizePreference && <p className="text-xs font-medium text-destructive">{errors.sizePreference.message}</p>}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto h-10 px-4 font-bold !text-sm uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
          <Save className="h-4 w-4 mr-2" />
          {isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}