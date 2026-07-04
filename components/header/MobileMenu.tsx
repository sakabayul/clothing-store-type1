import Link from 'next/link';

import {
  Sheet,
  SheetTitle,
  SheetHeader,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { NavbarSearch } from '@/features/search';
import { Menu, ShoppingBag, Heart, Home, Layers } from 'lucide-react';
import { getYear } from '@/utils';

interface MobileMenuProps {
  profileName: string;
  ownerName: string;
  updatedAt: string;
}

export function MobileMenu({ profileName, ownerName, updatedAt }: MobileMenuProps) {
  return (
    <Sheet>
      {/* Tombol Trigger Hamburger - Hanya muncul di layar mobile/tablet (< md) */}
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground hover:text-foreground">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-[300px] sm:w-[350px] flex flex-col justify-between bg-background border-r border-border">
        <div className="space-y-6 ml-5">
          {/* Header Drawer */}
          <SheetHeader className="text-left border-b border-border pb-4">
            <SheetTitle className="text-xl font-bold text-primary">
              { profileName }
            </SheetTitle>
          </SheetHeader>

          {/* Search Bar khusus Mobile */}
          <div className="mr-10">
            <NavbarSearch />
          </div>

          {/* Menu Navigasi */}
          <nav className="flex flex-col gap-2">
            <Link 
              href="/" 
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link 
              href="/products" 
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Layers className="h-4 w-4" />
              All Products
            </Link>
            <Link 
              href="/wishlist" 
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Heart className="h-4 w-4" />
              Wishlist
            </Link>
            <Link 
              href="/cart" 
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              Cart
            </Link>
          </nav>
        </div>

        {/* Footer di dalam Drawer (Opsional, untuk info/akun) */}
        <div className="border-t border-border py-4 text-xs text-muted-foreground text-center">
          © { getYear(updatedAt) } | All Rights Reserved | { ownerName }.
        </div>
      </SheetContent>
    </Sheet>
  );
}