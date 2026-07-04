'use client';

import Link from 'next/link';
import { ShoppingBag, Heart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlistStore, useCartStore } from '@/stores';
import { useHydrated } from '@/hooks/use-hydrated';

export function HeaderActions() {
  const isHydrated = useHydrated();
  const wishlistItems = useWishlistStore((state) => state.items);
  const cartItems = useCartStore((state) => state.items);

  const wishlistCount = isHydrated ? wishlistItems.length : 0;
  const cartCount = isHydrated ? cartItems.length : 0;

  return (
    <div className="flex items-center gap-2 justify-end flex-1">
      {/* Wishlist */}
      <Button variant="ghost" size="icon" asChild className="relative">
        <Link href="/wishlist">
          <Heart className="h-5 w-5" />
          {wishlistCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-pulse">
              {wishlistCount}
            </span>
          )}
          <span className="sr-only">Wishlist</span>
        </Link>
      </Button>

      {/* Cart */}
      <Button variant="ghost" size="icon" asChild className="relative">
        <Link href="/cart">
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {cartCount}
            </span>
          )}
          <span className="sr-only">Cart</span>
        </Link>
      </Button>

      {/* User Profile */}
      <Button variant="ghost" size="icon" asChild>
        <Link href="/account/profile">
          <User className="h-5 w-5" />
          <span className="sr-only">Account</span>
        </Link>
      </Button>
    </div>
  );
}