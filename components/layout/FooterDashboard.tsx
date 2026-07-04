import Link from 'next/link';
import { getYear } from '@/utils';
import { getStoreProfile } from '@/services/store.service';

export async function FooterDashboard() {
  const storeProfile = await getStoreProfile();
  return (
    <footer className="w-full mx-auto max-w-7xl border-t border-border/60 bg-card py-6">
      <div className="container px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground">
        <p>© {getYear(storeProfile.metadata.updatedAt) || "2026"} {storeProfile.business.companyName || "Toko Baju Online"}. Hak Cipta Dilindungi.</p>
        <div className="flex items-center gap-4">
          <Link href="/info?tab=terms" className="hover:!text-muted-foreground transition-colors">
            Syarat & Ketentuan
          </Link>
          <Link href="/info?tab=privacy" className="hover:!text-muted-foreground transition-colors">
            Kebijakan Privasi
          </Link>
          <Link href="/contact" className="hover:!text-muted-foreground transition-colors">
            Bantuan
          </Link>
        </div>
      </div>
    </footer>
  );
}
