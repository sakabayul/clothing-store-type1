/**
 * Order Confirmation Component
 * Step 4 of checkout: Order confirmation and success
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/shared/ui';
import { formatPrice, formatDate } from '@/shared/lib/utils';
import { useCheckoutStore } from '@/stores';

export const OrderConfirmation: React.FC = () => {
  const { order } = useCheckoutStore();

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-semibold">Order not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Success Message */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl text-green-600">✓</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Successful!</h1>
        <p className="text-gray-600">Thank you for your purchase</p>
      </div>

      {/* Order Info Card */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="font-bold text-lg text-gray-800">{order.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Order Date</p>
            <p className="font-semibold text-gray-800">{formatDate(order.createdAt)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <p className="font-semibold text-green-600">✓ {order.status}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="font-bold text-lg text-blue-600">{formatPrice(order.total)}</p>
          </div>
        </div>
      </div>

      {/* Payment Instructions */}
      {order.paymentMethod === 'VA' && order.paymentInstruction && (
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded mb-6">
          <h3 className="font-semibold text-amber-800 mb-2">Payment Instructions</h3>
          <p className="text-amber-700">{order.paymentInstruction}</p>
          <p className="text-sm text-amber-600 mt-2">Please complete the payment within 24 hours</p>
        </div>
      )}

      {/* Order Details */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h2 className="font-bold text-lg text-gray-800 mb-4">Order Details</h2>

        {/* Items */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3">Items Ordered</h3>
          <div className="space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    {item.color} • {item.size} • Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-semibold text-gray-800">
                  {formatPrice((item.discountPrice || item.price) * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3">Shipping Address</h3>
          <p className="text-gray-800">{order.address.fullName}</p>
          <p className="text-gray-600">{order.address.street}</p>
          <p className="text-gray-600">{order.address.city}, {order.address.postalCode}</p>
          <p className="text-gray-600">{order.address.province}</p>
          <p className="text-gray-600">Phone: {order.address.phone}</p>
        </div>

        {/* Shipping Method & Cost */}
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Shipping ({order.shippingMethod.name})</span>
            <span className="font-semibold text-gray-800">{formatPrice(order.shippingCost)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-200">
            <span className="font-bold text-gray-800">Total</span>
            <span className="font-bold text-lg text-blue-600">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Link href="/" className="flex-1">
          <Button variant="outline" className="w-full">
            Back to Home
          </Button>
        </Link>
        <Link href="/products" className="flex-1">
          <Button className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
};
