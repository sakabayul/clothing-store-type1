'use client';

import { 
  Button, Label, Input, Textarea, Select, 
  SelectContent, SelectItem, SelectTrigger,
  SelectValue
} from '@/components/ui';

import { UserAddress } from "@/models/user.model";
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';

// 1. SKEMA VALIDASI ZOD (DIPERSIAPKAN UNTUK INTEGRASI RAJAONGKIR / KURIR API)
import { addressFormSchema, type AddressFormValues } from '@/schemas/address.schema';

interface AddressFormProps {
  initialData: UserAddress | null;
  onSuccess: () => void;
}

export function AddressForm({ initialData, onSuccess }: AddressFormProps) {
  // 2. INTEGRASI REACT HOOK FORM DENGAN ZOD RESOLVER
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: {
      label: initialData?.label || '',
      type: (initialData?.type as 'HOME' | 'OFFICE' | 'OTHER') || 'HOME',
      receiverName: initialData?.receiverName || '',
      phone: initialData?.phone || '',
      cityId: initialData?.cityId || '3174',
      postalCode: initialData?.postalCode || '',
      fullAddress: initialData?.fullAddress || '',
      notes: initialData?.notes || '',
    },
  });

  // Sinkronisasi state internal komponen Select (Shadcn UI / Radix) dengan React Hook Form
  const currentType = useWatch({ control, name: "type" });
  const currentCity = useWatch({ control, name: "cityId" });

  const onSubmit = async (data: AddressFormValues) => {
    console.log('Payload Alamat Valid:', data);
    
    // Simulasi pengiriman data ke server API
    await new Promise((resolve) => setTimeout(resolve, 800));
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-foreground">
      
      {/* Label Alamat & Tipe */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="label" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Label Alamat</Label>
          <Input 
            id="label" 
            placeholder="Contoh: Rumah Utama, Kost, Kantor" 
            {...register('label')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.label ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.label && <p className="text-xs font-medium text-destructive">{errors.label.message}</p>}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="type" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Tipe Lokasi</Label>
          <Select 
            value={currentType}
            onValueChange={(val: 'HOME' | 'OFFICE' | 'OTHER') => setValue('type', val, { shouldValidate: true })}
          >
            <SelectTrigger id="type" className={`h-11 border-border/80 text-sm ${errors.type ? 'border-destructive' : ''}`}>
              <SelectValue placeholder="Pilih tipe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="HOME" className="text-sm">Rumah / Rumah Tinggal</SelectItem>
              <SelectItem value="OFFICE" className="text-sm">Kantor / Tempat Kerja</SelectItem>
              <SelectItem value="OTHER" className="text-sm">Lainnya</SelectItem>
            </SelectContent>
          </Select>
          {errors.type && <p className="text-xs font-medium text-destructive">{errors.type.message}</p>}
        </div>
      </div>

      {/* Detail Penerima */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="receiverName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Penerima</Label>
          <Input 
            id="receiverName" 
            {...register('receiverName')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.receiverName ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.receiverName && <p className="text-xs font-medium text-destructive">{errors.receiverName.message}</p>}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor HP Penerima</Label>
          <Input 
            id="phone" 
            type="tel" 
            placeholder="Contoh: 0812XXXXXXXX" 
            {...register('phone')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.phone ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.phone && <p className="text-xs font-medium text-destructive">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Daerah Geografis */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cityId" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kota / Kabupaten</Label>
          <Select 
            value={currentCity} 
            onValueChange={(val) => setValue('cityId', val, { shouldValidate: true })}
          >
            <SelectTrigger id="cityId" className={`h-11 border-border/80 text-sm ${errors.cityId ? 'border-destructive' : ''}`}>
              <SelectValue placeholder="Pilih Kota" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3174" className="text-sm">Kota Jakarta Selatan</SelectItem>
              <SelectItem value="3171" className="text-sm">Kota Jakarta Central</SelectItem>
            </SelectContent>
          </Select>
          {errors.cityId && <p className="text-xs font-medium text-destructive">{errors.cityId.message}</p>}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="postalCode" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kode Pos</Label>
          <Input 
            id="postalCode" 
            maxLength={5}
            {...register('postalCode')}
            className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.postalCode ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.postalCode && <p className="text-xs font-medium text-destructive">{errors.postalCode.message}</p>}
        </div>
      </div>

      {/* Alamat Lengkap */}
      <div className="space-y-2">
        <Label htmlFor="fullAddress" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Alamat Lengkap</Label>
        <Textarea 
          id="fullAddress" 
          placeholder="Nama jalan, nomor rumah, RT/RW, nomor unit apartemen, blok" 
          {...register('fullAddress')}
          className={`min-h-[80px] border-border/80 text-sm focus-visible:ring-primary/20 leading-relaxed resize-none ${errors.fullAddress ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
        />
        {errors.fullAddress && <p className="text-xs font-medium text-destructive">{errors.fullAddress.message}</p>}
      </div>

      {/* Catatan Untuk Kurir */}
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Catatan Kurir (Opsional)</Label>
        <Input 
          id="notes" 
          placeholder="Contoh: Pagar hitam, titip satpam, dll." 
          {...register('notes')}
          className={`h-11 border-border/80 text-sm focus-visible:ring-primary/20 ${errors.notes ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
        />
        {errors.notes && <p className="text-xs font-medium text-destructive">{errors.notes.message}</p>}
      </div>

      {/* Tombol Simpan Aksi */}
      <div className="flex justify-end gap-3 pt-3 border-t border-border/50">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onSuccess} 
          disabled={isSubmitting}
          className="h-11 px-5 !text-xs font-semibold text-foreground border-border hover:text-muted-foreground"
        >
          Batal
        </Button>
        <Button 
          type="submit" 
          disabled={isSubmitting} 
          className="h-11 px-6 font-bold !text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
        >
          {isSubmitting ? 'Menyimpan...' : 'Simpan Alamat'}
        </Button>
      </div>
    </form>
  );
}