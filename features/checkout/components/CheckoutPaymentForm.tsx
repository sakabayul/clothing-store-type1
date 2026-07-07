'use client';

// Support pendukung dari luar
import React from 'react';

import { 
  CreditCard, ArrowLeft, Loader2, QrCode, 
  Building2, ReceiptText, ShieldCheck,
} from 'lucide-react';
import {
  Button, Card, CardContent, CardHeader, CardTitle,
  RadioGroup, RadioGroupItem, Separator
} from '@/components/ui';

import { useCartStore } from '@/stores';
import type { Order, OrderItem } from '@/models/order.model';
import { generateOrderId, formatPrice } from '@/utils';

// Support milik features checkout sendiri
import { useCheckoutStore } from '../stores/checkout.store';


interface CheckoutPaymentFormProps {
  onNext?: () => void;
  onBack?: () => void;
}

export const CheckoutPaymentForm: React.FC<CheckoutPaymentFormProps> = ({ onNext, onBack }) => {
  const { paymentMethod, setPaymentMethod, setStep, address, shippingMethod, setOrder } = useCheckoutStore();
  const { items: cartItems, total: subtotal, clearCart } = useCartStore();
  const [selectedMethod, setSelectedMethod] = React.useState<'VA' | 'QRIS' | ''>(paymentMethod || '');
  const [isProcessing, setIsProcessing] = React.useState(false);

  const shippingCost = shippingMethod?.price || 0;
  const finalTotal = subtotal + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMethod || !address || !shippingMethod) return;

    setIsProcessing(true);

    // 1. Pemetaan Struktur Cart Items ke Format OrderItem Flat Baru
    const formattedItems: OrderItem[] = cartItems.map((item) => ({
      id: item.id,
      productId: item.productId || '',
      name: item.name,
      image: item.image,
      size: item.size || '-',   // Mengeluarkan nilai size dari objek bersarang
      color: item.color || '-', // Mengeluarkan nilai color dari objek bersarang
      price: item.price,
      originalPrice: item.originalPrice || item.price, // Menyediakan harga asli jika ada diskon
      quantity: item.quantity,
    }));

    // Simulasi pemrosesan pembuatan invoice transaksi
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const userId = 'usr_01JAB9TW23R8F6';
    
    // 2. Pembuatan Objek Mengikuti Struktur Data Order Baru
    const order: Order = {
      id: generateOrderId(),
      userId: userId,
      invoiceNumber: `INV/${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}/DWS/${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'PENDING',
      
      // Keuangan Terperinci
      subtotal: subtotal,
      shippingCost: shippingCost,
      total: finalTotal,
      
      // Salinan snapshot data alamat statis (anti-perubahan data master)
      shippingAddress: {
        label: address.label,
        receiverName: address.receiverName,
        phone: address.phone,
        fullAddress: address.fullAddress,
        postalCode: address.postalCode,
        province: address.province,
        city: address.city,
        district: address.district,
        subdistrict: address.subdistrict,
        notes: address.notes,
      },
      
      shippingMethod: shippingMethod,
      items: formattedItems,
      paymentMethod: selectedMethod,
      paymentInstruction:
        selectedMethod === 'VA'
          ? 'Transfer ke: BCA 1234567890 (PT Toko Baju Online)'
          : 'Scan QR code dengan aplikasi pembayaran digital (Gopay/OVO/Dana)',
      createdAt: new Date().toISOString(),
    };

    setPaymentMethod(selectedMethod);
    setOrder(order);

    // Simulasi rekonsiliasi konfirmasi pembayaran instan gateway
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // 3. Update status setelah pembayaran sukses ke PROCESSING (Menunggu Dikirim Kurir)
    const completedOrder: Order = {
      ...order,
      status: 'PROCESSING', 
    };
    
    setOrder(completedOrder);
    clearCart();
    setStep('confirmation');
    onNext?.();
    
    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-background text-foreground">
      
      {/* 1. SECTION HEADER */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-border">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary border border-primary/10">
          <CreditCard className="h-4 w-4" />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight">Metode Pembayaran</h2>
      </div>

      {/* 2. PAYMENT METHOD OPTIONS (RADIO GROUP) */}
      <RadioGroup
        value={selectedMethod}
        onValueChange={(value) => setSelectedMethod(value as 'VA' | 'QRIS')}
        className="space-y-3"
        disabled={isProcessing}
      >
        {/* Opsi 1: Virtual Account */}
        <label
          htmlFor="payment-va"
          className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all bg-card ${
            selectedMethod === 'VA'
              ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
              : 'border-border/80 hover:border-muted-foreground/30 hover:bg-muted/30'
          }`}
        >
          <div className="flex items-center gap-4">
            <RadioGroupItem value="VA" id="payment-va" className="border-muted-foreground/40" />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <p className="font-bold text-sm tracking-tight">Virtual Account (Transfer Bank)</p>
                <p className="text-xs text-muted-foreground font-light">BCA, Mandiri, BNI, BRI, Danamon</p>
              </div>
            </div>
          </div>
        </label>

        {/* Opsi 2: QRIS */}
        <label
          htmlFor="payment-qris"
          className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all bg-card ${
            selectedMethod === 'QRIS'
              ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
              : 'border-border/80 hover:border-muted-foreground/30 hover:bg-muted/30'
          }`}
        >
          <div className="flex items-center gap-4">
            <RadioGroupItem value="QRIS" id="payment-qris" className="border-muted-foreground/40" />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                <QrCode className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <p className="font-bold text-sm tracking-tight">QRIS / Dompet Digital</p>
                <p className="text-xs text-muted-foreground font-light">GoPay, OVO, Dana, LinkAja, ShopeePay</p>
              </div>
            </div>
          </div>
        </label>
      </RadioGroup>

      {/* 3. ORDER SUMMARY CARD */}
      <Card className="border border-border bg-card/40 shadow-sm">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <ReceiptText className="h-3.5 w-3.5" />
            Ringkasan Pembayaran
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2 space-y-2.5 text-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="font-light">Subtotal ({cartItems.length} Barang)</span>
            <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="font-light">Ongkos Kirim ({shippingMethod?.name || 'Belum dipilih'})</span>
            <span className="font-medium text-foreground">{formatPrice(shippingCost)}</span>
          </div>
          
          <Separator className="bg-border/60 my-1" />
          
          <div className="flex justify-between items-baseline pt-1">
            <span className="font-bold text-foreground">Total Pembayaran</span>
            <span className="text-lg font-extrabold text-primary tracking-tight">
              {formatPrice(finalTotal)}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* SECURITY INDICATION BADGE */}
      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground font-light">
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
        <span>Enkripsi SSL aman. Pembayaran Anda terlindungi oleh sistem payment gateway.</span>
      </div>

      {/* 4. FORM ACTION NAVIGATION */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-border/40">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={isProcessing}
          className="w-full sm:flex-1 h-11 text-primary hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
        
        <Button
          type="submit"
          disabled={!selectedMethod || isProcessing}
          className="w-full sm:flex-1 font-bold h-11 text-xs shadow-md shadow-primary/10 transition-all"
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Memproses Transaksi...
            </>
          ) : (
            'Selesaikan Pembayaran'
          )}
        </Button>
      </div>

    </form>
  );
};