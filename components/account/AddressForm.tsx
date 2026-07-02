'use client';

import React, { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Address } from '@/types/address';

interface AddressFormProps {
  initialData: Address | null;
  onSuccess: () => void;
}

export function AddressForm({ initialData, onSuccess }: AddressFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulasi respons interaksi API
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4 text-foreground">
      
      {/* Label Alamat & Tipe */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="label" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Label Alamat</Label>
          <Input id="label" placeholder="Contoh: Rumah Utama, Kost, Kantor" defaultValue={initialData?.label || ''} className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Tipe Lokasi</Label>
          <Select defaultValue={initialData?.type || 'HOME'}>
            <SelectTrigger id="type" className="h-11 rounded-xl border-border/80 text-sm">
              <SelectValue placeholder="Pilih tipe" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="HOME" className="text-sm">Rumah / Rumah Tinggal</SelectItem>
              <SelectItem value="OFFICE" className="text-sm">Kantor / Tempat Kerja</SelectItem>
              <SelectItem value="OTHER" className="text-sm">Lainnya</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Detail Penerima */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="receiverName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama Penerima</Label>
          <Input id="receiverName" defaultValue={initialData?.receiverName || ''} className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor HP Penerima</Label>
          <Input id="phone" type="tel" placeholder="Contoh: 0812XXXXXXXX" defaultValue={initialData?.phone || ''} className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
        </div>
      </div>

      {/* Daerah Geografis (Simulasi Bertingkat untuk RajaOngkir / Kurir API) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kota / Kabupaten</Label>
          <Select defaultValue={initialData?.cityId || '3174'}>
            <SelectTrigger id="city" className="h-11 rounded-xl border-border/80 text-sm">
              <SelectValue placeholder="Pilih Kota" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="3174" className="text-sm">Kota Jakarta Selatan</SelectItem>
              <SelectItem value="3171" className="text-sm">Kota Jakarta Pusat</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="postalCode" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Kode Pos</Label>
          <Input id="postalCode" defaultValue={initialData?.postalCode || ''} className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" required />
        </div>
      </div>

      {/* Alamat Lengkap */}
      <div className="space-y-2">
        <Label htmlFor="fullAddress" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Alamat Lengkap</Label>
        <Textarea id="fullAddress" placeholder="Nama jalan, nomor rumah, RT/RW, nomor unit apartemen, blok" defaultValue={initialData?.fullAddress || ''} className="rounded-xl min-h-[80px] border-border/80 text-sm focus-visible:ring-primary/20 leading-relaxed resize-none" required />
      </div>

      {/* Catatan Untuk Kurir */}
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Catatan Kurir (Opsional)</Label>
        <Input id="notes" placeholder="Contoh: Pagar hitam, titip satpam, dll." defaultValue={initialData?.notes || ''} className="rounded-xl h-11 border-border/80 text-sm focus-visible:ring-primary/20" />
      </div>

      {/* Tombol Simpan Aksi */}
      <div className="flex justify-end gap-3 pt-3 border-t border-border/50">
        <Button type="button" variant="outline" onClick={onSuccess} className="h-11 px-5 rounded-xl text-xs font-semibold text-muted-foreground border-border hover:text-foreground">
          Batal
        </Button>
        <Button type="submit" disabled={isLoading} className="h-11 px-6 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
          {isLoading ? 'Menyimpan...' : 'Simpan Alamat'}
        </Button>
      </div>
    </form>
  );
}