/**
 * Product Detail Component
 * Detailed view of a single product with variant selection
 */

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/shared/ui';
import { formatPrice, getDiscountPercentage } from '@/shared/lib/utils';
import { useCartStore, useWishlistStore } from '@/stores';
import type { Product, CartItem } from '@/models';

interface ProductDetailProps {
  product: Product;
  onAddToCart?: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]?.size || 'S');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { addItem: addToCart } = useCartStore();
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const currentVariant = product.variants.find((v) => v.color === selectedColor && v.size === selectedSize);
  const maxStock = currentVariant?.stock || 0;
  const isStockAvailable = maxStock > 0;
  const discountPercent = getDiscountPercentage(product.price, product.discountPrice);

  const handleAddToCart = async () => {
    if (!isStockAvailable) return;

    setIsAddingToCart(true);

    const cartItem: CartItem = {
      id: product.id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      discountPrice: product.discountPrice,
      color: selectedColor,
      size: selectedSize,
      quantity,
      maxStock,
    };

    addToCart(cartItem);
    onAddToCart?.();

    setIsAddingToCart(false);
    setQuantity(1);
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image Gallery */}
      <div>
        <div className="relative w-full aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {product.discountPrice && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg font-semibold">
              -{discountPercent}%
            </div>
          )}
        </div>
        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, idx) => (
              <div key={idx} className="relative aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer">
                <Image
                  src={img}
                  alt={`${product.name} ${idx}`}
                  fill
                  sizes="(max-width: 768px) 25vw, 120px"
                  className="object-cover hover:opacity-80"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>

        {/* Rating */}
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-lg">
                {i < Math.round(product.rating) ? '★' : '☆'}
              </span>
            ))}
          </div>
          <span className="ml-2 text-gray-600">({product.rating})</span>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-800">
              {formatPrice(product.discountPrice || product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-lg text-gray-500 line-through">{formatPrice(product.price)}</span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-6">{product.description}</p>

        {/* Color Selection */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">Color</h3>
          <div className="flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color.color}
                onClick={() => {
                  setSelectedColor(color.color);
                  setQuantity(1);
                }}
                className={`w-10 h-10 rounded-full border-2 transition-all ${
                  selectedColor === color.color ? 'border-gray-800 ring-2 ring-offset-2 ring-gray-300' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.color}
              />
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
          <div className="flex gap-3">
            {product.sizes.map((size) => {
              const variant = product.variants.find((v) => v.color === selectedColor && v.size === size.size);
              return (
                <button
                  key={size.size}
                  onClick={() => {
                    setSelectedSize(size.size);
                    setQuantity(1);
                  }}
                  disabled={!variant || variant.stock === 0}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    selectedSize === size.size
                      ? 'bg-blue-600 text-white'
                      : variant && variant.stock > 0
                        ? 'border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                        : 'border-2 border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {size.size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stock Info */}
        <div className="mb-6">
          {isStockAvailable ? (
            <p className="text-green-600 font-semibold">
              {maxStock > 10 ? 'Stok Tersedia' : `Hanya ${maxStock} tersisa`}
            </p>
          ) : (
            <p className="text-red-600 font-semibold">Stok Habis</p>
          )}
        </div>

        {/* Quantity Selection */}
        {isStockAvailable && (
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={maxStock}
                value={quantity}
                onChange={(e) => setQuantity(Math.min(maxStock, Math.max(1, parseInt(e.target.value) || 1)))}
                className="w-16 h-10 border border-gray-300 rounded-lg text-center"
              />
              <button
                onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            size="lg"
            onClick={handleAddToCart}
            disabled={!isStockAvailable || isAddingToCart}
            isLoading={isAddingToCart}
            className="flex-1"
          >
            Add to Cart
          </Button>
          <Button
            size="lg"
            variant={inWishlist ? 'secondary' : 'outline'}
            onClick={handleWishlistToggle}
          >
            ♥
          </Button>
        </div>
      </div>
    </div>
  );
};
