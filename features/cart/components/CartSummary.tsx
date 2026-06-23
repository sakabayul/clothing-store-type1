/**
 * Cart Summary Component
 * Display cart totals and checkout button
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/shared/ui';
import { formatPrice } from '@/shared/lib/utils';
import { useCartStore } from '@/stores';

export const CartSummary: React.FC = () => {
  const { subtotal, discount, total, items } = useCartStore();
  const shippingCost = 0; // To be calculated in checkout

  const isEmpty = items.length === 0;

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h3 className="font-bold text-lg text-gray-800 mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className="text-sm text-gray-500">(Calculated at checkout)</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6 pt-4">
        <span className="font-bold text-gray-800">Total</span>
        <span className="text-2xl font-bold text-blue-600">{formatPrice(total)}</span>
      </div>

      <Link href="/checkout" className="block">
        <Button size="lg" disabled={isEmpty} className="w-full">
          Proceed to Checkout
        </Button>
      </Link>

      <Link href="/products" className="block mt-3">
        <Button variant="outline" className="w-full">
          Continue Shopping
        </Button>
      </Link>
    </div>
  );
};
