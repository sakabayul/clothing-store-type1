'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ShieldAlert } from 'lucide-react';
import React, { useState } from 'react';

interface AddPaymentFormProps {
  onSuccess: () => void;
}

export function AddPaymentForm({ onSuccess }: AddPaymentFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulasi integrasi tokenisasi dengan payment gateway (Xendit/Midtrans)
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4 text-foreground">
      
      {/* Nomor Kartu */}
      <div className="space-y-2">
        <Label htmlFor="cardNumber" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nomor Kartu Kredit / Debit</Label>
        <Input id="cardNumber" placeholder="0000 0000 0000 0000" maxLength={19} className="rounded-xl h-11 border-border/80 text-sm font-mono focus-visible:ring-primary/20" required />
      </div>

      {/* Nama Pemilik Kartu */}
      <div className="space-y-2">
        <Label htmlFor="cardName" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Nama di Atas Kartu</Label>
        <Input id="cardName" placeholder="CONTOH: ALEX MORGAN" className="rounded-xl h-11 border-border/80 text-sm uppercase focus-visible:ring-primary/20" required />
      </div>

      {/* Masa Berlaku & CVV */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="expiry" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Masa Berlaku</Label>
          <Input id="expiry" placeholder="MM / YY" maxLength={5} className="rounded-xl h-11 border-border/80 text-sm text-center font-mono focus-visible:ring-primary/20" required />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="cvv" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">CVV / CVC</Label>
            <span className="text-[10px] text-muted-foreground font-light underline cursor-help">3 Digit Belakang</span>
          </div>
          <Input id="cvv" type="password" placeholder="•••" maxLength={3} className="rounded-xl h-11 border-border/80 text-sm text-center font-mono focus-visible:ring-primary/20" required />
        </div>
      </div>

      {/* Warning Microcopy */}
      <div className="p-3 bg-muted/40 rounded-xl flex gap-2 items-start text-[10px] text-muted-foreground font-light leading-relaxed">
        <ShieldAlert className="h-4 w-4 shrink-0 text-muted-foreground/80 mt-0.5" />
        <p>Sistem kami akan memverifikasi kartu dengan melakukan otorisasi senilai Rp10.000 (akan dikembalikan secara otomatis dalam hitungan menit).</p>
      </div>

      {/* Footer Tombol Aksi */}
      <div className="flex justify-end gap-3 pt-3 border-t border-border/50">
        <Button type="button" variant="outline" onClick={onSuccess} className="h-11 px-5 rounded-xl text-xs font-semibold text-muted-foreground border-border hover:text-foreground">
          Batal
        </Button>
        <Button type="submit" disabled={isLoading} className="h-11 px-6 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
          {isLoading ? 'Menghubungkan...' : 'Verifikasi Kartu'}
        </Button>
      </div>
    </form>
  );
}