'use client';

import React from 'react';
import { Truck, ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui';
import { formatPrice } from '@/utils';
import { useCheckoutStore } from '@/stores';
import { useShippingMethods } from '@/hooks';

interface CheckoutShippingFormProps {
  onNext?: () => void;
  onBack?: () => void;
}

export const CheckoutShippingForm: React.FC<CheckoutShippingFormProps> = ({ onNext, onBack }) => {
  const { shippingMethod, setShippingMethod, setStep } = useCheckoutStore();
  const { data: shippingMethods = [], isLoading } = useShippingMethods();
  const [selectedId, setSelectedId] = React.useState<string | undefined>(shippingMethod?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;

    const selected = shippingMethods.find((m) => m.id === selectedId);
    if (selected) {
      setShippingMethod(selected);
      setStep('payment');
      onNext?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-background text-foreground">
      
      {/* HEADER JUDUL */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-border/60">
        <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary border border-primary/10">
          <Truck className="h-4 w-4" />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight">Metode Pengiriman</h2>
      </div>

      {/* LOADING STATE DENGAN SKELETON */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="border border-border/60">
              <CardContent className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <Skeleton className="h-4 w-4 rounded-full shrink-0" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-4 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* INTERAKTIF LIST BERBASIS SHADCN RADIO GROUP */
        <RadioGroup
          value={selectedId}
          onValueChange={(value) => setSelectedId(value)}
          className="space-y-3"
        >
          {shippingMethods.map((method) => {
            const isSelected = selectedId === method.id;
            return (
              <label
                key={method.id}
                htmlFor={method.id}
                className={`group relative flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all bg-card shadow-sm ${
                  isSelected
                    ? 'border-primary ring-2 ring-primary/20 ring-offset-0 bg-primary/5'
                    : 'border-border/80 hover:border-muted-foreground/30 hover:bg-muted/30'
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  {/* Shadcn Radio Item */}
                  <RadioGroupItem
                    value={method.id}
                    id={method.id}
                    className="shrink-0 border-muted-foreground/40 data-[state=checked]:border-primary data-[state=checked]:text-primary"
                  />
                  
                  <div className="space-y-0.5">
                    <p className="font-bold text-sm sm:text-base text-foreground tracking-tight">
                      {method.name}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 font-light">
                      <Clock className="h-3 w-3" />
                      Estimasi: 2-4 hari kerja
                    </p>
                  </div>
                </div>

                {/* Harga Kurir */}
                <span className={`font-extrabold text-sm sm:text-base tracking-tight shrink-0 ${
                  isSelected ? 'text-primary' : 'text-foreground'
                }`}>
                  {formatPrice(method.price)}
                </span>
              </label>
            );
          })}
        </RadioGroup>
      )}

      {/* ALUR NAVIGASI BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/40">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="w-full sm:flex-1 font-semibold h-11 border-border rounded-xl text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
        
        <Button
          type="submit"
          disabled={!selectedId || isLoading}
          className="w-full sm:flex-1 font-bold h-11 rounded-xl text-xs bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 transition-all duration-200"
        >
          Lanjut ke Pembayaran
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

    </form>
  );
};