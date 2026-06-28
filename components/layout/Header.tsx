import Link from 'next/link';
import { MobileMenu } from '../common/MobileMenu';
import { NavbarSearch } from '@/features/search';
import { HeaderActions } from '../common/HeaderActions'; // 👈 Import sub-komponen client tadi

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex h-16 items-center justify-between">
        
        {/* Brand Logo (Server-side rendered, super fast) */}
        <div className="flex items-center gap-4 md:gap-8 flex-1">
          <MobileMenu />

          <Link href="/" className="text-xl font-bold tracking-tight text-primary">
            Toko Baju
          </Link>
        </div>

        {/* Search Bar */}
        <div className="hidden md:block w-full max-w-md">
          <NavbarSearch />
        </div>

        {/* Client Islands: Hanya area ini yang memproses JS interaktif di browser */}
        <HeaderActions /> 

      </div>
    </header>
  );
}