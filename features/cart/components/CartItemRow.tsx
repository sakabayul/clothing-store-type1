/**
 * Cart Item Component
 * Individual cart item row
 */

'use client';

import React from 'react';
import Image from 'next/image';
import { formatPrice } from '@/shared/lib/utils';
import { useCartStore } from '@/stores';
import type { CartItem } from '@/models';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();

  const price = item.discountPrice || item.price;
  const itemTotal = price * item.quantity;

  return (
    <div className="flex gap-4 pb-4 border-b border-gray-200">
      {/* Product Image */}
      <div className="relative w-20 h-20 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800">{item.name}</h4>
        <p className="text-sm text-gray-600">
          {item.color} • {item.size}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity - 1)}
            className="w-6 h-6 border border-gray-300 rounded text-sm hover:bg-gray-100"
          >
            -
          </button>
          <span className="w-8 text-center text-sm">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity + 1)}
            disabled={item.quantity >= item.maxStock}
            className="w-6 h-6 border border-gray-300 rounded text-sm hover:bg-gray-100 disabled:opacity-50"
          >
            +
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="text-right flex flex-col justify-between">
        <div>
          <p className="font-semibold text-gray-800">{formatPrice(itemTotal)}</p>
          {item.discountPrice && (
            <p className="text-xs text-gray-500 line-through">{formatPrice(item.price * item.quantity)}</p>
          )}
        </div>
        <button
          onClick={() => removeItem(item.id, item.color, item.size)}
          className="text-red-600 text-sm hover:text-red-700 font-semibold"
        >
          Remove
        </button>
      </div>
    </div>
  );
};
