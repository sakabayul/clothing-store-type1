/**
 * Checkout Shipping Form Component
 * Step 2 of checkout: Select shipping method
 */

'use client';

import React from 'react';
import { Button } from '@/shared/ui';
import { formatPrice } from '@/shared/lib/utils';
import { useCheckoutStore } from '@/stores';
import { useShippingMethods } from '@/hooks';
import type { ShippingMethod } from '@/models';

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
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Method</h2>

      {isLoading ? (
        <p className="text-gray-600">Loading shipping methods...</p>
      ) : (
        <div className="space-y-3">
          {shippingMethods.map((method) => (
            <label
              key={method.id}
              className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50"
              style={{
                borderColor: selectedId === method.id ? '#2563eb' : '#e5e7eb',
                backgroundColor: selectedId === method.id ? '#eff6ff' : 'white',
              }}
            >
              <input
                type="radio"
                name="shipping"
                value={method.id}
                checked={selectedId === method.id}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <div className="ml-4 flex-1">
                <p className="font-semibold text-gray-800">{method.name}</p>
                <p className="text-sm text-gray-600">Estimated: 2-4 business days</p>
              </div>
              <p className="font-bold text-blue-600">{formatPrice(method.price)}</p>
            </label>
          ))}
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button type="submit" disabled={!selectedId || isLoading} className="flex-1">
          Next: Payment Method
        </Button>
      </div>
    </form>
  );
};
