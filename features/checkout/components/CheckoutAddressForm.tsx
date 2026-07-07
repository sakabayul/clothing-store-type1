'use client';

import React, { useEffect, useState } from 'react';
import { UserAddress } from '@/models/user.model';
import { addressSchema } from '../schema/checkout.schema';
import { useCheckoutStore } from '@/stores';
import { Button, Input, Label, Separator } from '@/components/ui';
import { MapPin, ArrowRight, Loader2, User, Phone, Home, FileText, Tag } from 'lucide-react';
import { findAddressByUserId } from '@/services/address.service';

interface CheckoutAddressFormProps {
  onNext?: () => void;
}

const initialFormState: UserAddress = {
  id: '',
  userId: '',
  label: '',
  receiverName: '',
  phone: '',
  provinceId: '',
  cityId: '',
  districtId: '',
  subdistrictId: '',
  postalCode: '',
  fullAddress: '',
  notes: '',
  isDefault: false,
  type: 'HOME'
};

export const CheckoutAddressForm: React.FC<CheckoutAddressFormProps> = ({ onNext }) => {
  const { setAddress, setStep } = useCheckoutStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Inisialisasi awal menggunakan initialFormState kosong
  const [formData, setFormData] = useState<UserAddress>(initialFormState);

  // Mengambil data alamat user secara asinkronus saat komponen di-render pertama kali
  useEffect(() => {
    const fetchUserAddress = async () => {
      try {
        setIsLoadingData(true);
        const addresses = await findAddressByUserId('usr_01JAB9TW23R8F6');
        
        if (addresses && addresses.length > 0) {
          // Fungsi findAddressByUserId otomatis mengembalikan alamat default di indeks 0
          setFormData(addresses[0]);
        }
      } catch (error) {
        console.error("Gagal mengambil data alamat:", error);
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchUserAddress();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = addressSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: Record<string, string> = {};
      
      result.error.issues.forEach((issue) => {
        const path = issue.path[0] as string;
        if (!formattedErrors[path]) {
          formattedErrors[path] = issue.message;
        }
      });

      setErrors(formattedErrors);
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    setAddress(result.data as UserAddress);
    setStep('shipping');
    onNext?.();
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // State Pengkondisian: Tampilkan loading ketika data json sedang dibaca/didownload
  if (isLoadingData) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground animate-pulse">
          Memuat Alamat Pengiriman...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-background text-foreground max-w-2xl mx-auto">
      
      {/* HEADER SECTION */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-border">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary border border-primary/10">
          <MapPin className="h-4 w-4" />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight">Alamat Pengiriman</h2>
      </div>

      <div className="space-y-5">
        
        {/* BARIS 1: LABEL ALAMAT & NAMA RECEIVER */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="label" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5" /> Label Alamat
            </Label>
            <Input
              id="label"
              name="label"
              value={formData.label}
              onChange={handleChange}
              placeholder="Contoh: Rumah Utama, Kantor, Kost"
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.label ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.label && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.label}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="receiverName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" /> Nama Penerima
            </Label>
            <Input
              id="receiverName"
              name="receiverName"
              value={formData.receiverName}
              onChange={handleChange}
              placeholder="Masukkan nama penerima..."
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.receiverName ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.receiverName && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.receiverName}</p>
            )}
          </div>
        </div>

        {/* BARIS 2: TELEPON */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" /> No. Telepon / WhatsApp
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Contoh: 081234567xxx"
            className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.phone ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            required
          />
          {errors.phone && (
            <p className="text-xs font-medium text-destructive mt-1">{errors.phone}</p>
          )}
        </div>

        {/* BARIS 3: STRUKTUR ID WILAYAH (PROVINSI & KOTA) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="provinceId" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              ID Provinsi
            </Label>
            <Input
              id="provinceId"
              name="provinceId"
              value={formData.provinceId}
              onChange={handleChange}
              placeholder="Contoh: 31"
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.provinceId ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.provinceId && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.provinceId}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cityId" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              ID Kota / Kabupaten
            </Label>
            <Input
              id="cityId"
              name="cityId"
              value={formData.cityId}
              onChange={handleChange}
              placeholder="Contoh: 3174"
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.cityId ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.cityId && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.cityId}</p>
            )}
          </div>
        </div>

        {/* BARIS 4: KECAMATAN, KELURAHAN, KODE POS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="districtId" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              ID Kecamatan
            </Label>
            <Input
              id="districtId"
              name="districtId"
              value={formData.districtId}
              onChange={handleChange}
              placeholder="Contoh: 317401"
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.districtId ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.districtId && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.districtId}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="subdistrictId" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              ID Kelurahan
            </Label>
            <Input
              id="subdistrictId"
              name="subdistrictId"
              value={formData.subdistrictId}
              onChange={handleChange}
              placeholder="Contoh: 3174011001"
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.subdistrictId ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.subdistrictId && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.subdistrictId}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="postalCode" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Kode Pos
            </Label>
            <Input
              id="postalCode"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              placeholder="5 digit angka"
              maxLength={5}
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.postalCode ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.postalCode && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.postalCode}</p>
            )}
          </div>
        </div>

        {/* BARIS 5: ALAMAT LENGKAP */}
        <div className="space-y-2">
          <Label htmlFor="fullAddress" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Home className="h-3.5 w-3.5" /> Alamat Lengkap
          </Label>
          <Input
            id="fullAddress"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleChange}
            placeholder="Nama jalan, nomor rumah, RT/RW, kompleks, atau apartemen..."
            className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.fullAddress ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            required
          />
          {errors.fullAddress && (
            <p className="text-xs font-medium text-destructive mt-1">{errors.fullAddress}</p>
          )}
        </div>

        {/* BARIS 6: CATATAN (OPSIONAL) */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" /> Catatan Tambahan (Opsional)
          </Label>
          <Input
            id="notes"
            name="notes"
            value={formData.notes || ''}
            onChange={handleChange}
            placeholder="Warna pagar, instruksi titip barang, dll..."
            className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.notes ? 'border-destructive focus-visible:ring-destructive' : ''}`}
          />
          {errors.notes && (
            <p className="text-xs font-medium text-destructive mt-1">{errors.notes}</p>
          )}
        </div>

      </div>

      <Separator className="bg-border/60 my-2" />

      {/* TOMBOL SUBMIT */}
      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full font-bold h-11 rounded-xl text-xs bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 transition-all duration-200"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Menyimpan Alamat...
          </>
        ) : (
          <>
            Lanjut: Pilih Pengiriman
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

    </form>
  );
};