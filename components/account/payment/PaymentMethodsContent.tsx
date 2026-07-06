'use client';

import {
  Button, Dialog, DialogContent, DialogDescription,
  DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui';

import { useState } from 'react';
import { SavedPayment } from '@/types/payment';
import { AddPaymentForm } from './AddPaymentForm';
import { PaymentCardItem } from './PaymentCardItem';
import { Plus, ShieldCheck } from 'lucide-react';

const INITIAL_PAYMENTS: SavedPayment[] = [
  {
    id: "pay_1",
    type: "CREDIT_CARD",
    providerName: "Visa",
    accountNumberMasked: "•••• •••• •••• 8824",
    accountHolderName: "Alex Morgan",
    expiryDate: "12/28",
    isDefault: true,
    metadata: { cardBrand: "visa" }
  },
  {
    id: "pay_2",
    type: "CREDIT_CARD",
    providerName: "Mastercard",
    accountNumberMasked: "•••• •••• •••• 4311",
    accountHolderName: "Alex Morgan",
    expiryDate: "05/29",
    isDefault: false,
    metadata: { cardBrand: "mastercard" }
  },
  {
    id: "pay_3",
    type: "E_WALLET",
    providerName: "GoPay",
    accountNumberMasked: "0812 •••• 7890",
    accountHolderName: "Alex Morgan",
    isDefault: false,
    metadata: { walletIconColor: "text-blue-500" }
  }
];

export function PaymentMethodsContent() {
  const [payments, setPayments] = useState<SavedPayment[]>(INITIAL_PAYMENTS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSetDefault = (id: string) => {
    setPayments((prev) =>
      prev.map((pay) => ({
        ...pay,
        isDefault: pay.id === id,
      }))
    );
  };

  const handleDelete = (id: string) => {
    setPayments((prev) => prev.filter((pay) => pay.id !== id));
  };

  return (
    <div className="space-y-6 text-foreground bg-background">
      
      {/* HEADER PANEL & DIALOG MODAL TRIGGER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Metode Pembayaran</h1>
          <p className="text-xs sm:text-sm text-foreground">
            Simpan informasi pembayaran Anda dengan aman untuk transaksi checkout satu klik yang instan.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-10 px-4 font-bold !text-xs uppercase shadow-sm">
              <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
              Hubungkan Kartu
            </Button>
          </DialogTrigger>
          <DialogContent className="w-full sm:max-w-md">
            <DialogHeader className="text-left space-y-1">
              <DialogTitle className="text-lg font-black tracking-tight uppercase">
                Tambah Kartu Baru
              </DialogTitle>
              <DialogDescription className="text-xs text-foreground">
                Mendukung enkripsi SSL penuh. Kami tidak menyimpan kode rahasia CVV kartu Anda.
              </DialogDescription>
            </DialogHeader>
            <AddPaymentForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* SEKSI NOTIFIKASI KEAMANAN SEKURITI */}
      <div className="flex items-center gap-3 p-3.5 rounded-lg border border-emerald-500/10 bg-emerald-500/5 text-emerald-700 text-xs" role="note">
        <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
        <p>Setiap detail kartu kredit Anda dienkripsi penuh menggunakan standar keamanan ketat <strong>PCI-DSS Compliant</strong>. Transaksi belanja baju Anda terjamin 100% aman.</p>
      </div>

      {/* RENDER GRID METODE PEMBAYARAN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {payments.map((payment) => (
          <PaymentCardItem 
            key={payment.id}
            payment={payment}
            onSetDefault={handleSetDefault}
            onDelete={handleDelete}
          />
        ))}
      </div>

    </div>
  );
}