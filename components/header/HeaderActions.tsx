'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Heart, User, LogOut, ReceiptText, Store, Ticket } from 'lucide-react';
import {
  Button,
  Avatar,
  AvatarImage,
  AvatarFallback,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui';
import { useCartStore } from '@/stores';
import { useHydrated } from '@/hooks/use-hydrated';
import { useUserProfile } from '@/hooks/useUserProfile';


interface HeaderActionProps {
  initialHeader?: boolean;
}

export function HeaderActions({initialHeader}: HeaderActionProps) {
  const router = useRouter();
  const isHydrated = useHydrated();
  const cartItems = useCartStore((state) => state.items);

  // Asumsi: useUserProfile mengembalikan data berupa objek profil tunggal (bukan array kosong)
  const { data: profile, isLoading } = useUserProfile();

  const cartCount = isHydrated ? cartItems.length : 0;

  const handleLogout = async () => {
    try {
      // Jalankan fungsi penghapusan token/session API Anda di sini
      console.log('User logged out');
      router.push('/login');
    } catch (error) {
      console.error('Gagal melakukan logout:', error);
    }
  };

  // Inisial nama cadangan jika gambar avatar gagal dimuat
  const userInitials = profile?.profile.fullName ? profile.profile.fullName.substring(0, 2).toUpperCase() : 'U';

  return (
    <div className="flex items-center gap-1.5 sm:gap-7 justify-end flex-1">
      {/* Action Products & Cart */}
      <div className='flex gap-2'>
        {/* PRODUCTS BUTTON */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
        >
          <Link href="/products">
            <Store className="!h-5 !w-5" />
          </Link>
        </Button>

        {/* CART BUTTON */}
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
        >
          <Link href="/cart">
            <ShoppingBag className="!h-5 !w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-black text-primary-foreground animate-pulse">
                {cartCount}
              </span>
            )}
            <span className="sr-only">Wishlist ({cartCount})</span>
          </Link>
        </Button>
      </div>

      {/* USER PROFILE DROPDOWN (Shadcn/ui) */}
      {initialHeader && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-9 w-9 rounded-full p-0 border border-border/40 bg-background hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/70 shrink-0 select-none"
              aria-label="Buka menu pengguna"
            >
              <Avatar className="h-8 w-8 transition-transform active:scale-95 duration-200">
                <AvatarImage
                  src={profile?.profile.avatar || 'https://i.pravatar.cc/' + Math}
                  alt={profile?.profile.fullName || 'User Avatar'}
                  className="object-cover"
                />
                <AvatarFallback className="text-xs font-bold bg-primary/10 text-primary font-mono">
                  {isLoading ? '...' : userInitials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-56 mt-1 border border-border/60 bg-card p-1 text-foreground shadow-md animate-in fade-in-50 slide-in-from-top-1"
          >
            {/* Label Informasi Pengguna */}
            <DropdownMenuLabel className="px-2.5 py-2 font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-bold leading-none tracking-tight text-foreground truncate">
                  {profile?.profile.fullName || 'Pelanggan Setia'}
                </p>
                <p className="text-xs leading-none text-muted-foreground truncate font-medium">
                  {profile?.email || 'user@example.com'}
                </p>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-border/60 mx-1" />

            {/* Grup Navigasi Utama */}
            <DropdownMenuGroup>
              <DropdownMenuItem
                asChild
                className="cursor-pointer text-xs font-semibold px-2.5 py-2 focus:bg-muted/80 gap-2.5"
              >
                <Link href="/account/profile">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Informasi Akun
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem
                asChild
                className="cursor-pointer text-xs font-semibold px-2.5 py-2 focus:bg-muted/80 gap-2.5"
              >
                <Link href="/account/vouchers">
                  <Ticket className="h-4 w-4 text-muted-foreground" />
                  Vaoucher
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem
                asChild
                className="cursor-pointer text-xs font-semibold px-2.5 py-2 focus:bg-muted/80 gap-2.5"
              >
                <Link href="/wishlist">
                  <Heart className="h-4 w-4 text-muted-foreground" />
                  Wishlist
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuItem
              asChild
              className="cursor-pointer text-xs font-semibold px-2.5 py-2 focus:bg-muted/80 gap-2.5"
            >
              <Link href="/account/orders">
                <ReceiptText className="h-4 w-4 text-muted-foreground" />
                Histori Pesanan
              </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-border/60 mx-1" />

            {/* Tombol Aksi Keluar */}
            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer text-xs font-bold px-2.5 py-2 text-destructive focus:text-destructive focus:bg-destructive/5 gap-2.5"
            >
              <LogOut className="h-4 w-4" />
              Keluar Aplikasi
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
