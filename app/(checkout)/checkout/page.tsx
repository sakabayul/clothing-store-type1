'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Truck, CreditCard, CheckCircle2, ShoppingCart, ArrowLeft } from 'lucide-react';
import {
  CheckoutAddressForm,
  CheckoutShippingForm,
  CheckoutPaymentForm,
  OrderConfirmation,
} from '@/features/checkout/components';
import { useCheckoutStore, useCartStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui';

type StepType = 'address' | 'shipping' | 'payment' | 'confirmation';

interface StepperConfig {
  id: StepType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CHECKOUT_STEPS: StepperConfig[] = [
  { id: 'address', label: 'Alamat', icon: MapPin },
  { id: 'shipping', label: 'Pengiriman', icon: Truck },
  { id: 'payment', label: 'Pembayaran', icon: CreditCard },
  { id: 'confirmation', label: 'Selesai', icon: CheckCircle2 },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items } = useCartStore();
  const { step, setStep } = useCheckoutStore();

  const currentStepIndex = CHECKOUT_STEPS.findIndex((s) => s.id === step);

  // 1. CONDITION RENDER: EMPTY STATE (Keranjang Kosong)
  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="container mx-auto max-w-md py-20 px-4">
        <div className="flex flex-col items-center justify-center text-center p-8 border border-border rounded-2xl bg-card shadow-sm space-y-5">
          <div className="p-4 bg-muted text-muted-foreground rounded-full">
            <ShoppingCart className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-foreground">Keranjang Anda Kosong</h2>
            <p className="text-sm text-muted-foreground max-w-xs">
              Silakan pilih dan masukkan produk idaman Anda ke dalam keranjang terlebih dahulu sebelum melakukan checkout.
            </p>
          </div>
          <Button onClick={() => router.push('/cart')} className="w-full font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Keranjang
          </Button>
        </div>
      </div>
    );
  }

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setStep(CHECKOUT_STEPS[currentStepIndex - 1].id);
    }
  };

  const handleNext = () => {
    // Navigasi tingkat lanjut diatur secara asinkron di dalam masing-masing sub-komponen form
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-30 space-y-8 bg-background text-foreground">
      
      {/* 2. OPERASIONAL PROFESSIONAL STEPPER INDICATOR */}
      <div className="w-full bg-card border border-border p-4 md:p-6 rounded-2xl shadow-sm">
        <div className="relative flex items-center justify-between w-full">
          
          {/* Garis Progress Penghubung Belakang */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-muted -z-10" />
          
          {/* Jalur Progress Aktif Mengikuti Index Langkah */}
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-primary transition-all duration-300 ease-in-out -z-10"
            style={{ width: `${(currentStepIndex / (CHECKOUT_STEPS.length - 1)) * 100}%` }}
          />

          {CHECKOUT_STEPS.map((item, index) => {
            const Icon = item.icon;
            const isCompleted = index < currentStepIndex;
            const isActive = index === currentStepIndex;

            return (
              <div key={item.id} className="flex flex-col items-center group">
                <div
                  className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border transition-all duration-300 font-bold text-xs md:text-sm bg-background ${
                    isActive 
                      ? 'border-primary ring-4 ring-primary/10 text-primary scale-110 shadow-sm'
                      : isCompleted
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 md:h-5 md:w-5" />
                </div>
                <span
                  className={`text-[10px] md:text-xs font-bold mt-2 tracking-tight transition-colors duration-200 hidden sm:block ${
                    isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. DYNAMIC STEP CONTAINER COMPONENT */}
      <Card className="border border-border bg-card shadow-sm rounded-2xl overflow-hidden transition-all duration-300">
        <CardContent className="p-6 md:p-10">
          {step === 'address' && <CheckoutAddressForm onNext={handleNext} />}
          {step === 'shipping' && <CheckoutShippingForm onNext={handleNext} onBack={handleBack} />}
          {step === 'payment' && <CheckoutPaymentForm onNext={handleNext} onBack={handleBack} />}
          {step === 'confirmation' && <OrderConfirmation />}
        </CardContent>
      </Card>
      
    </div>
  );
}