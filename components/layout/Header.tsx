import Link from 'next/link';
import { ShoppingBag, Heart, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileMenu } from '../common/MobileMenu';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-4 md:gap-8">
          <MobileMenu />

          <Link href="/" className="text-xl font-bold tracking-tight text-primary">
            Toko Baju
          </Link>
          
          {/* Main Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/products" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Products
            </Link>
          </nav>
        </div>

        {/* Search Bar (Operational UI) */}
        <div className="hidden sm:flex max-w-xs w-full mx-4 relative items-center">
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input 
            type="search" 
            placeholder="Cari pakaian favoritmu..." 
            className="pl-9 h-9 bg-muted/50 focus-visible:ring-primary"
          />
        </div>

        {/* Actions / Icons */}
        <div className="flex items-center gap-2">
          
          {/* Wishlist */}
          <Button variant="ghost" size="icon" asChild className="relative text-muted-foreground hover:text-foreground">
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-pulse">
                3
              </span>
              <span className="sr-only">Wishlist</span>
            </Link>
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" asChild className="relative text-muted-foreground hover:text-foreground">
            <Link href="/cart">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                2
              </span>
              <span className="sr-only">Cart</span>
            </Link>
          </Button>

          {/* User Profile / Account */}
          <Button variant="ghost" size="icon" asChild className="text-muted-foreground hover:text-foreground">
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