'use client';

import { useState } from 'react';
import { SavedPayment } from '@/types/payment';
import { AddPaymentForm } from './AddPaymentForm';
import { RiVisaLine, RiMastercardLine } from 'react-icons/ri';
import { CreditCard, Plus, MoreVertical, Trash2, Check, ShieldCheck, Wallet } from 'lucide-react';
import { Badge, Button, Card, CardContent, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui';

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
    setPayments(prev => prev.map(pay => ({
      ...pay,
      isDefault: pay.id === id
    })));
  };

  const handleDelete = (id: string) => {
    setPayments(prev => prev.filter(pay => pay.id !== id));
  };

  // Icon Resolver untuk Berbagai Provider Finansial
  const renderCardIcon = (payment: SavedPayment) => {
    if (payment.type === 'E_WALLET') {
      return <Wallet className="h-6 w-6 text-primary" />;
    }
    if (payment.metadata?.cardBrand === 'visa') {
      return <RiVisaLine className="h-8 w-8 text-blue-600" />;
    }
    if (payment.metadata?.cardBrand === 'mastercard') {
      return <RiMastercardLine className="h-8 w-8 text-orange-500" />;
    }
    return <CreditCard className="h-6 w-6 text-muted-foreground" />;
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border/60">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Metode Pembayaran</h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-light">
            Simpan informasi pembayaran Anda dengan aman untuk transaksi checkout satu klik yang instan.
          </p>
        </div>

        {/* Dialog Modal Add Payment */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-10 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm self-start sm:self-auto">
              <Plus className="h-4 w-4 mr-2" />
              Hubungkan Kartu
            </Button>
          </DialogTrigger>
          <DialogContent className="w-full sm:max-w-md rounded-2xl border border-border/60 bg-card p-6 text-foreground">
            <DialogHeader className="text-left space-y-1">
              <DialogTitle className="text-lg font-black tracking-tight uppercase">
                Tambah Kartu Baru
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground font-light">
                Mendukung enkripsi SSL penuh. Kami tidak menyimpan kode rahasia CVV kartu Anda.
              </DialogDescription>
            </DialogHeader>
            <AddPaymentForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Sekuriti Pembayaran */}
      <div className="flex items-center gap-3 p-3.5 rounded-xl border border-emerald-500/10 bg-emerald-500/5 text-emerald-700 text-xs font-light">
        <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" />
        <p>
          Setiap detail kartu kredit Anda dienkripsi penuh menggunakan standar keamanan ketat <strong>PCI-DSS Compliant</strong>. Transaksi belanja baju Anda terjamin 100% aman.
        </p>
      </div>

      {/* Grid List Kartu/Wallet Tersimpan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {payments.map((payment) => {
          return (
            <Card 
              key={payment.id} 
              className={`border rounded-2xl transition-all overflow-hidden bg-card ${
                payment.isDefault 
                  ? 'border-primary shadow-sm ring-1 ring-primary/20' 
                  : 'border-border/60 shadow-xs hover:border-border'
              }`}
            >
              <CardContent className="p-5 flex items-start justify-between gap-4">
                <div className="flex gap-4 items-start">
                  {/* Sisi Kiri: Visual Icon */}
                  <div className="h-11 w-14 rounded-xl border border-border/60 bg-muted/40 flex items-center justify-center shrink-0">
                    {renderCardIcon(payment)}
                  </div>

                  {/* Sisi Tengah: Deskripsi */}
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-sm text-foreground tracking-tight">{payment.providerName}</span>
                      {payment.isDefault && (
                        <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-transparent text-[10px] font-bold rounded-md px-1.5 py-0.5">
                          Utama
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm font-bold tracking-wider text-foreground font-mono">{payment.accountNumberMasked}</p>
                    <div className="text-[11px] font-light text-muted-foreground flex items-center gap-3">
                      <span className="truncate max-w-[120px] uppercase">{payment.accountHolderName}</span>
                      {payment.expiryDate && (
                        <span>Exp: {payment.expiryDate}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sisi Kanan: Menu Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground shrink-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="rounded-xl border border-border/60 bg-card text-foreground">
                    {!payment.isDefault && (
                      <>
                        <DropdownMenuItem onClick={() => handleSetDefault(payment.id)} className="text-xs font-semibold gap-2 cursor-pointer focus:bg-muted/60">
                          <Check className="h-3.5 w-3.5 text-emerald-500" /> Jadikan Utama
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(payment.id)} className="text-xs font-semibold gap-2 text-destructive focus:text-destructive cursor-pointer focus:bg-destructive/5">
                          <Trash2 className="h-3.5 w-3.5" /> Putuskan Koneksi
                        </DropdownMenuItem>
                      </>
                    )}
                    {payment.isDefault && (
                      <div className="px-2 py-1.5 text-[11px] text-muted-foreground font-light max-w-[150px]">
                        Metode utama tidak bisa dihapus langsung.
                      </div>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>

              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}