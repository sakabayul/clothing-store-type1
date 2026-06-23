'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckoutAddressForm,
  CheckoutShippingForm,
  CheckoutPaymentForm,
  OrderConfirmation,
} from '@/features/checkout/components';
import { useCheckoutStore } from '@/stores';
import { useCartStore } from '@/stores';
import { Button } from '@/components/ui';

export default function CheckoutPage() {
  const router = useRouter();
  const { items } = useCartStore();
  const { step, setStep } = useCheckoutStore();

  // Redirect to cart if empty
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-semibold mb-4">Your cart is empty</p>
        <Button onClick={() => router.push('/cart')}>Back to Cart</Button>
      </div>
    );
  }

  const handleBack = () => {
    const steps: Array<'address' | 'shipping' | 'payment' | 'confirmation'> = [
      'address',
      'shipping',
      'payment',
      'confirmation',
    ];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    // Navigation is handled within each step component
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <div className={`text-sm font-semibold ${step === 'address' ? 'text-blue-600' : 'text-gray-600'}`}>
              Address
            </div>
          </div>
          <div className="h-1 flex-1 mx-2 bg-gray-300" />
          <div className="flex-1">
            <div className={`text-sm font-semibold ${step === 'shipping' ? 'text-blue-600' : 'text-gray-600'}`}>
              Shipping
            </div>
          </div>
          <div className="h-1 flex-1 mx-2 bg-gray-300" />
          <div className="flex-1">
            <div className={`text-sm font-semibold ${step === 'payment' ? 'text-blue-600' : 'text-gray-600'}`}>
              Payment
            </div>
          </div>
          <div className="h-1 flex-1 mx-2 bg-gray-300" />
          <div className="flex-1">
            <div className={`text-sm font-semibold ${step === 'confirmation' ? 'text-blue-600' : 'text-gray-600'}`}>
              Confirmation
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg p-8">
        {step === 'address' && <CheckoutAddressForm onNext={handleNext} />}
        {step === 'shipping' && <CheckoutShippingForm onNext={handleNext} onBack={handleBack} />}
        {step === 'payment' && <CheckoutPaymentForm onNext={handleNext} onBack={handleBack} />}
        {step === 'confirmation' && <OrderConfirmation />}
      </div>
    </div>
  );
}
