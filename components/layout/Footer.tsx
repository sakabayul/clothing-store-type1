import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTiktok, FaCcVisa, FaCcMastercard } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { FooterNewsletter } from '../footer/FooterNewsletter';
import { getStoreProfile } from '@/services/store.service';
import { getYear } from '@/utils';

export async function Footer() {
  const storeProfile = await getStoreProfile();

  return (
    <footer className="border-t border-border bg-muted/30 text-foreground">
      
      {/* 1. TOP SECTION: VALUE PROPOSITIONS */}
      <div className="border-b border-border bg-muted/50">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary shrink-0">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm">Gratis Ongkir</h5>
              <p className="text-xs text-foreground">Minimal transaksi Rp 500.000</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary shrink-0">
              <RotateCcw className="h-6 w-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm">14 Hari Pengembalian</h5>
              <p className="text-xs text-foreground">Garansi ukuran tidak pas atau cacat</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="rounded-full bg-primary/10 p-3 text-primary shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm">Pembayaran Aman</h5>
              <p className="text-xs text-foreground">Enkripsi SSL & Payment Gateway resmi</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION: BRAND, NEWSLETTER & NAVIGATION LINKS */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          
          {/* Brand Info & Newsletter Container */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="text-xl font-black tracking-tight text-primary uppercase">
              {storeProfile?.name || 'Store Name'}
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed text-foreground">
              {storeProfile?.description || 'Store Description'}
            </p>
            {/* Memanggil Client Component Form di Sini */}
            <FooterNewsletter />
          </div>

          {/* Links Grid System */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h4 className="text-xs sm:text-sm font-bold tracking-tight text-foreground uppercase">Customer Service</h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-foreground">
                <li><Link className="hover:!text-muted-foreground transition-colors" href="/contact">Contact Us</Link></li>
                <li><Link className="hover:!text-muted-foreground transition-colors" href="/info?tab=faqs">FAQs</Link></li>
                <li><Link className="hover:!text-muted-foreground transition-colors" href="/info?tab=returns">Returns & Exchanges</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs sm:text-sm font-bold tracking-tight text-foreground uppercase">Information</h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-foreground">
                <li><Link className="hover:!text-muted-foreground transition-colors" href="/info?tab=privacy">Kebijakan Privasi</Link></li>
                <li><Link className="hover:!text-muted-foreground transition-colors" href="/info?tab=terms">Syarat & Ketentuan</Link></li>
                <li><Link className="hover:!text-muted-foreground transition-colors" href="/info?tab=shipping">Shipping Info</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-4">
              <h4 className="text-xs sm:text-sm font-bold tracking-tight text-foreground uppercase">Follow Us</h4>
              <div className="flex gap-2">
                <Button variant="outline" asChild size="icon" className="h-9 w-9 rounded-xl border-border/80 text-muted-foreground hover:text-foreground">
                  <Link href={storeProfile?.socialMedia?.instagram || "https://instagram.com"} target="_blank" rel="noopener noreferrer">
                    <FaInstagram className="h-4 w-4" />
                    <span className="sr-only">Instagram</span>
                  </Link>
                </Button>
                <Button variant="outline" asChild size="icon" className="h-9 w-9 rounded-xl border-border/80 text-muted-foreground hover:text-foreground">
                  <Link href={storeProfile?.socialMedia?.facebook || "https://facebook.com"} target="_blank" rel="noopener noreferrer">
                    <FaFacebook className="h-4 w-4" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                </Button>
                <Button variant="outline" asChild size="icon" className="h-9 w-9 rounded-xl border-border/80 text-muted-foreground hover:text-foreground">
                  <Link href={storeProfile?.socialMedia?.tiktok || "https://tiktok.com"} target="_blank" rel="noopener noreferrer">
                    <FaTiktok className="h-4 w-4" />
                    <span className="sr-only">TikTok</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM SECTION: COPYRIGHT & GATEWAY ICONS */}
      <div className="border-t border-border bg-muted/50 py-6">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <p className="text-[11px] text-muted-foreground font-light">
            &copy; {getYear(storeProfile.metadata.updatedAt) || "2026"} {storeProfile.business.companyName || "Toko Baju Online"}. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-2.5 text-muted-foreground/60">
            <span className="text-[9px] font-bold uppercase tracking-wider mr-1">We Accept:</span>
            <FaCcVisa className="h-4 w-6 transition-colors hover:text-foreground" />
            <FaCcMastercard className="h-4 w-6 transition-colors hover:text-foreground" />
          </div>
        </div>
      </div>

    </footer>
  );
}