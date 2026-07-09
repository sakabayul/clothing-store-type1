'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';

// 1. Array Data Slide Banner
const HERO_BANNERS = [
  {
    id: 1,
    image: 'https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_1200/Benner_1_kqcbsu',
    tag: 'Koleksi Premium 2026',
    title: 'Gaya Fashion Terkini',
    description: 'Tingkatkan kepercayaan dirimu dengan koleksi pakaian eksklusif, material premium, dan kenyamanan maksimal sepanjang hari.',
    ctaText: 'Belanja Sekarang',
    ctaLink: '/products?collection=new',
  },
  {
    id: 2,
    image: 'https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_1200/Benner_3_bbqjh9',
    tag: 'Penawaran Terbatas',
    title: 'Sentuhan Gaya Modern',
    description: 'Temukan tren kasual hingga formal yang dirancang khusus untuk memenuhi standar gaya hidup urban yang dinamis.',
    ctaText: 'Lihat Promo',
    ctaLink: '/products?filter=promo',
  },
  {
    id: 3,
    image: 'https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_1200/Benner_2_f6lvwl',
    tag: 'Tren Global',
    title: 'Kenyamanan Tanpa Batas',
    description: 'Nikmati kombinasi estetika minimalis dan potongan presisi dengan penawaran harga terbaik langsung dari konveksi utama.',
    ctaText: 'Eksplor Mode',
    ctaLink: '/products',
  },
];

export function HeroSection() {
  return (
    <section className="w-full">
      <div className="mx-auto">
        <Carousel
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: false,
            }),
          ]}
          className="w-full overflow-hidden shadow-md group/carousel"
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {HERO_BANNERS.map((slide) => (
              <CarouselItem key={slide.id}>
                {/* Frame Utama Hero */}
                <div className="relative w-full h-[460px] md:h-[520px] bg-muted overflow-hidden flex items-center">
                  
                  {/* Latar Belakang Gambar */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={slide.image || "/TidakAdaGambar.png"}
                      alt={slide.title}
                      fill
                      priority={slide.id === 1} // Prioritaskan pemuatan gambar pertama (LCP)
                      sizes="100vw"
                      className="object-cover object-center transition-transform duration-[5000s] scale-100 group-hover/carousel:scale-[1.02]"
                    />
                    {/* Dark overlay scrim cerdas untuk menjaga keterbacaan teks kontras tinggi */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent md:from-black/70 md:via-black/30 md:to-transparent" />
                  </div>

                  {/* Konten Teks di Atas Gambar */}
                  <div className="relative z-10 w-full max-w-2xl px-6 sm:px-12 md:px-16 lg:px-20 text-white space-y-4 md:space-y-6">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20 uppercase tracking-wider">
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                      {slide.tag}
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none drop-shadow-sm">
                      {slide.title}
                    </h1>

                    <p className="text-sm md:text-base text-zinc-200 leading-relaxed max-w-lg drop-shadow-sm font-light">
                      {slide.description}
                    </p>

                    <div className="pt-2">
                      <Button
                        size="lg"
                        asChild
                        className="group px-6 h-12 shadow-lg bg-background !text-primary hover:bg-primary hover:!text-primary-foreground active:scale-95 transition-all duration-500"
                      >
                        <Link href={slide.ctaLink} className="gap-2">
                          {slide.ctaText}
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigasi Tombol Manual (Hanya muncul saat kursor diarahkan ke area carousel di layar besar) */}
          <CarouselPrevious className="absolute left-4 -translate-y-1/2 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 bg-background/80 hover:bg-background border-border" />
          <CarouselNext className="absolute right-4 -translate-y-1/2 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 bg-background/80 hover:bg-background border-border" />
        </Carousel>
      </div>
    </section>
  );
}