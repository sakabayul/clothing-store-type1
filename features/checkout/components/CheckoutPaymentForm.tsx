/**
 * Checkout Payment Form Component
 * Step 3 of checkout: Select payment method
 */

'use client';

import React from 'react';
import { Button } from '@/shared/ui';
import { useCheckoutStore } from '@/stores';
import { useCartStore } from '@/stores';
import { generateOrderId, formatPrice } from '@/shared/lib/utils';
import type { Order } from '@/models';

interface CheckoutPaymentFormProps {
  onNext?: () => void;
  onBack?: () => void;
}

export const CheckoutPaymentForm: React.FC<CheckoutPaymentFormProps> = ({ onNext, onBack }) => {
  const { paymentMethod, setPaymentMethod, setStep, address, shippingMethod, setOrder } = useCheckoutStore();
  const { items, total, clearCart } = useCartStore();
  const [selectedMethod, setSelectedMethod] = React.useState<'VA' | 'QRIS' | ''>(paymentMethod || '');
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMethod || !address || !shippingMethod) return;

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const order: Order = {
      id: generateOrderId(),
      status: 'PENDING_PAYMENT',
      items,
      address,
      shippingMethod,
      shippingCost: shippingMethod.price,
      total: total + shippingMethod.price,
      paymentMethod: selectedMethod,
      paymentInstruction:
        selectedMethod === 'VA'
          ? 'Transfer ke: BCA 1234567890 (PT Toko Baju Online)'
          : 'Scan QR code dengan aplikasi pembayaran digital',
      createdAt: new Date().toISOString(),
    };

    setPaymentMethod(selectedMethod);
    setOrder(order);

    // Simulate payment confirmation
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Update order status to SUCCESS
    const completedOrder: Order = {
      ...order,
      status: 'SUCCESS',
    };
    setOrder(completedOrder);
    clearCart();
    setStep('confirmation');
    onNext?.();

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Method</h2>

      {/* Payment Options */}
      <div className="space-y-3">
        <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50"
          style={{
            borderColor: selectedMethod === 'VA' ? '#2563eb' : '#e5e7eb',
            backgroundColor: selectedMethod === 'VA' ? '#eff6ff' : 'white',
          }}
        >
          <input
            type="radio"
            name="payment"
            value="VA"
            checked={selectedMethod === 'VA'}
            onChange={(e) => setSelectedMethod(e.target.value as 'VA')}
            className="w-4 h-4 text-blue-600"
          />
          <div className="ml-4 flex-1">
            <p className="font-semibold text-gray-800">Bank Transfer (Virtual Account)</p>
            <p className="text-sm text-gray-600">BCA, Mandiri, BNI, BRI</p>
          </div>
        </label>

        <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50"
          style={{
            borderColor: selectedMethod === 'QRIS' ? '#2563eb' : '#e5e7eb',
            backgroundColor: selectedMethod === 'QRIS' ? '#eff6ff' : 'white',
          }}
        >
          <input
            type="radio"
            name="payment"
            value="QRIS"
            checked={selectedMethod === 'QRIS'}
            onChange={(e) => setSelectedMethod(e.target.value as 'QRIS')}
            className="w-4 h-4 text-blue-600"
          />
          <div className="ml-4 flex-1">
            <p className="font-semibold text-gray-800">QRIS/E-Wallet</p>
            <p className="text-sm text-gray-600">GoPay, OVO, Dana, LinkAja</p>
          </div>
        </label>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-3">Order Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal ({items.length} items)</span>
            <span className="text-gray-800">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping ({shippingMethod?.name})</span>
            <span className="text-gray-800">{formatPrice(shippingMethod?.price || 0)}</span>
          </div>
          <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-bold">
            <span>Total Payment</span>
            <span className="text-blue-600">{formatPrice((total + (shippingMethod?.price || 0)))}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} disabled={isProcessing} className="flex-1">
          Back
        </Button>
        <Button type="submit" disabled={!selectedMethod || isProcessing} isLoading={isProcessing} className="flex-1">
          Complete Payment
        </Button>
      </div>
    </form>
  );
};
