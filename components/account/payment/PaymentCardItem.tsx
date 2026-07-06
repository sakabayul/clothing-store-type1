'use client';

import {
  Badge, Button, Card, CardContent, DropdownMenu,
  DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui';

import { SavedPayment } from '@/types/payment';
import { RiVisaLine, RiMastercardLine } from 'react-icons/ri';
import { CreditCard, MoreVertical, Trash2, Check, Wallet } from 'lucide-react';

interface PaymentCardItemProps {
  payment: SavedPayment;
  onSetDefault: (id: string) => void;
  onDelete: (id: string) => void;
}

// Helper Visual Icon Resolver Terisolasi
const renderCardIcon = (payment: SavedPayment) => {
  if (payment.type === 'E_WALLET') {
    return <Wallet className="h-6 w-6 text-primary" aria-hidden="true" />;
  }
  if (payment.metadata?.cardBrand === 'visa') {
    return <RiVisaLine className="h-8 w-8 text-blue-600" aria-label="Visa Card" />;
  }
  if (payment.metadata?.cardBrand === 'mastercard') {
    return <RiMastercardLine className="h-8 w-8 text-orange-500" aria-label="Mastercard" />;
  }
  return <CreditCard className="h-6 w-6 text-muted-foreground" aria-hidden="true" />;
};

export function PaymentCardItem({ payment, onSetDefault, onDelete }: PaymentCardItemProps) {
  return (
    <Card 
      className={`py-0 border transition-all overflow-hidden bg-card shadow-sm hover:shadow-md ${
        payment.isDefault 
          ? 'border-primary ring-1 ring-primary/20' 
          : 'border-border/60 hover:border-border'
      }`}
    >
      <CardContent className="p-5 flex items-start justify-between gap-4">
        <div className="flex gap-4 items-start min-w-0">
          
          {/* Sisi Kiri: Visual Icon Provider */}
          <div className="h-11 w-14 rounded-lg border border-border/60 bg-muted/40 flex items-center justify-center shrink-0">
            {renderCardIcon(payment)}
          </div>

          {/* Sisi Tengah: Detail Masked Account */}
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-sm text-foreground tracking-tight">{payment.providerName}</span>
              {payment.isDefault && (
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10 text-[10px] font-bold rounded-md px-1.5 py-0.5">
                  Utama
                </Badge>
              )}
            </div>
            <p className="text-sm font-bold tracking-wider text-foreground">{payment.accountNumberMasked}</p>
            <div className="text-[11px] text-foreground flex items-center gap-3">
              <span className="truncate max-w-[120px] uppercase">{payment.accountHolderName}</span>
              {payment.expiryDate && (
                <span>Exp: {payment.expiryDate}</span>
              )}
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Kontrol Menu Interaktif */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground shrink-0"
              aria-label={`Opsi untuk akun ${payment.providerName}`}
            >
              <MoreVertical className="h-4 w-4" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44 rounded-xl border border-border/60 bg-card text-foreground">
            {!payment.isDefault && (
              <>
                <DropdownMenuItem 
                  onClick={() => onSetDefault(payment.id)} 
                  className="text-xs font-semibold gap-2 cursor-pointer focus:bg-muted/60"
                >
                  <Check className="h-3.5 w-3.5 text-emerald-500" /> Jadikan Utama
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onDelete(payment.id)} 
                  className="text-xs font-semibold gap-2 text-destructive focus:text-destructive cursor-pointer focus:bg-destructive/5"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Putuskan Koneksi
                </DropdownMenuItem>
              </>
            )}
            {payment.isDefault && (
              <div className="px-2 py-1.5 text-[11px] text-muted-foreground font-light leading-relaxed">
                Metode utama tidak bisa dihapus langsung.
              </div>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

      </CardContent>
    </Card>
  );
}