import Link from 'next/link';
import { ShoppingBag, Heart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MobileMenu } from '../common/MobileMenu';
import { NavbarSearch } from '@/features/search/NavbarSearch';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex h-16 items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-4 md:gap-8 flex-1">
          <MobileMenu />

          <Link href="/" className="text-xl font-bold tracking-tight text-primary">
            Toko Baju
          </Link>
        </div>

        {/* Search Bar (Operational UI) */}
        <div className="hidden md:block w-full max-w-md">
          <NavbarSearch />
        </div>

        {/* Actions / Icons */}
        <div className="flex flex-1 items-center gap-2 justify-end">
          
          {/* Wishlist */}
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-pulse">
                3
              </span>
              <span className="sr-only">Wishlist</span>
            </Link>
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/cart">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                2
              </span>
              <span className="sr-only">Cart</span>
            </Link>
          </Button>

          {/* User Profile / Account */}
          <Button variant="ghost" size="icon" asChild>
            <Link href="/account">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Link>
          </Button>

        </div>
      </div>
    </header>
  );
}