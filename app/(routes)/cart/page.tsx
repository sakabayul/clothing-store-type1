/**
 * Shopping Cart Page
 * Display cart items and summary
 */

'use client';

import Link from 'next/link';
import { CartItemRow, CartSummary } from '@/features/cart/components';
import { useCartStore } from '@/stores';
import { Button } from '@/components/ui';

export default function CartPage() {
  const { items } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
          <Link href="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6">
            <div className="space-y-4">
              {items.map((item) => (
                <CartItemRow key={`${item.id}-${item.color}-${item.size}`} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Cart Summary */}
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
