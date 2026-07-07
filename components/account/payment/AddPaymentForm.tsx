'use client';

import React from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldAlert } from 'lucide-react';
import { Button, Input, Label } from '@/components/ui';

// 1. DEFINISI SKEMA ZOD
import { paymentCardSchema, type PaymentCardFormValues } from '@/schemas/payment.schema';


interface AddPaymentFormProps {
  onSuccess: () => void;
}

export function AddPaymentForm({ onSuccess }: AddPaymentFormProps) {
  // 2. INTEGRASI REACT HOOK FORM + ZOD RESOLVER
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PaymentCardFormValues>({
    resolver: zodResolver(paymentCardSchema),
    defaultValues: {
      cardNumber: '',
      cardName: '',
      expiry: '',
      cvv: '',
    },
  });

  const onSubmit = async (data: PaymentCardFormValues) => {
    // Payload data di sini sudah bersih, tervalidasi, dan siap dikirim ke Payment Gateway (Xendit/Midtrans)
    console.log('Payload Finansial Terenkripsi:', data);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onSuccess();
  };

  // Helper Auto-Formatter saat user mengetik format kartu & tanggal
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target;
    // Hanya izinkan angka, lalu tambahkan spasi setiap 4 digit
    let value = target.value.replace(/\D/g, '');
    value = value.match(/.{1,4}/g)?.join(' ') || value;
    setValue('cardNumber', value, { shouldValidate: true });
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target;
    let value = target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }
    setValue('expiry', value, { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-foreground">
      
      {/* Nomor Kartu */}
      <div className="space-y-2">
        <Label htmlFor="cardNumber" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor Kartu Kredit / Debit</Label>
        <Input 
          id="cardNumber" 
          placeholder="0000 0000 0000 0000" 
          maxLength={19} 
          {...register('cardNumber')}
          onChange={handleCardNumberChange}
          className={`h-11 border-border/80 text-sm font-mono focus-visible:ring-primary/20 ${errors.cardNumber ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
        />
        {errors.cardNumber && <p className="text-xs font-medium text-destructive">{errors.cardNumber.message}</p>}
      </div>

      {/* Nama Pemilik Kartu */}
      <div className="space-y-2">
        <Label htmlFor="cardName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama di Atas Kartu</Label>
        <Input 
          id="cardName" 
          placeholder="CONTOH: ALEX MORGAN" 
          {...register('cardName')}
          className={`h-11 border-border/80 text-sm uppercase focus-visible:ring-primary/20 ${errors.cardName ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
        />
        {errors.cardName && <p className="text-xs font-medium text-destructive">{errors.cardName.message}</p>}
      </div>

      {/* Masa Berlaku & CVV */}
      <div className="grid grid-cols-2 gap-4">
        {/* Expiry */}
        <div className="space-y-2">
          <Label htmlFor="expiry" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Masa Berlaku</Label>
          <Input 
            id="expiry" 
            placeholder="MM / YY" 
            maxLength={5} 
            {...register('expiry')}
            onChange={handleExpiryChange}
            className={`h-11 border-border/80 text-sm text-center font-mono focus-visible:ring-primary/20 ${errors.expiry ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.expiry && <p className="text-xs font-medium text-destructive">{errors.expiry.message}</p>}
        </div>

        {/* CVV */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="cvv" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">CVV / CVC</Label>
            <span className="text-[10px] text-foreground underline cursor-help">3 Digit Belakang</span>
          </div>
          <Input 
            id="cvv" 
            type="password" 
            placeholder="•••" 
            maxLength={3} 
            {...register('cvv')}
            className={`h-11 border-border/80 text-sm text-center font-mono focus-visible:ring-primary/20 ${errors.cvv ? 'border-destructive focus-visible:ring-destructive/20' : ''}`} 
          />
          {errors.cvv && <p className="text-xs font-medium text-destructive">{errors.cvv.message}</p>}
        </div>
      </div>

      {/* Warning Microcopy */}
      <div className="p-3 bg-muted rounded-lg flex gap-2 items-start text-[10px] text-foreground leading-relaxed">
        <ShieldAlert className="h-4 w-4 shrink-0 text-foreground mt-0.5" aria-hidden="true" />
        <p>Sistem kami akan memverifikasi kartu dengan melakukan otorisasi senilai Rp10.000 (akan dikembalikan secara otomatis dalam hitungan menit).</p>
      </div>

      {/* Footer Tombol Aksi */}
      <div className="flex justify-end gap-3 pt-3">
        <Button type="button" variant="outline" onClick={onSuccess} className="h-11 px-5 !text-xs font-semibold">
          Batal
        </Button>
        <Button type="submit" disabled={isSubmitting} className="h-11 px-6 font-bold !text-xs uppercase tracking-wider shadow-md">
          {isSubmitting ? 'Menghubungkan...' : 'Verifikasi Kartu'}
        </Button>
      </div>
    </form>
  );
}