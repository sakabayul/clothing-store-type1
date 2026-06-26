'use client';

import React from 'react';
import { MapPin, ArrowRight, Loader2, User, Phone, Home } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { addressSchema } from '../schema/checkout.schema';
import { useCheckoutStore } from '@/stores';
import type { Address } from '@/models';

interface CheckoutAddressFormProps {
  onNext?: () => void;
}

export const CheckoutAddressForm: React.FC<CheckoutAddressFormProps> = ({ onNext }) => {
  const { address, setAddress, setStep } = useCheckoutStore();
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const [formData, setFormData] = React.useState<Address>(
    address || {
      fullName: '',
      phone: '',
      street: '',
      city: '',
      postalCode: '',
      province: '',
    },
  );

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
    setAddress(result.data as Address);
    setStep('shipping');
    onNext?.();
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-background text-foreground max-w-2xl mx-auto">
      
      {/* HEADER SECTION */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-border/60">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary border border-primary/10">
          <MapPin className="h-4 w-4" />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight">Alamat Pengiriman</h2>
      </div>

      <div className="space-y-5">
        
        {/* BARIS 1: NAMA LENGKAP & TELEPON (RESPONSIVE GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" /> Nama Lengkap
            </Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Masukkan nama penerima..."
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.fullName ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.fullName && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.fullName}</p>
            )}
          </div>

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
        </div>

        {/* BARIS 2: ALAMAT JALAN / DETAIL RUMAH */}
        <div className="space-y-2">
          <Label htmlFor="street" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Home className="h-3.5 w-3.5" /> Alamat Lengkap JALAN & No. Rumah
          </Label>
          <Input
            id="street"
            name="street"
            value={formData.street}
            onChange={handleChange}
            placeholder="Nama jalan, nomor rumah, RT/RW, kompleks, atau patokan bangunan..."
            className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.street ? 'border-destructive focus-visible:ring-destructive' : ''}`}
            required
          />
          {errors.street && (
            <p className="text-xs font-medium text-destructive mt-1">{errors.street}</p>
          )}
        </div>

        {/* BARIS 3: KOTA, PROVINSI, KODE POS (3-COLUMN RESPONSIVE GRID) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Kota / Kabupaten
            </Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Masukkan kota..."
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.city ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.city && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.city}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="province" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Provinsi
            </Label>
            <Input
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              placeholder="Masukkan provinsi..."
              className={`h-10 bg-muted/20 border-border focus-visible:ring-primary ${errors.province ? 'border-destructive focus-visible:ring-destructive' : ''}`}
              required
            />
            {errors.province && (
              <p className="text-xs font-medium text-destructive mt-1">{errors.province}</p>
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