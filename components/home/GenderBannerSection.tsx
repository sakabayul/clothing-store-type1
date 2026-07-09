'use client';

import Link from 'next/link';
import Image from 'next/image';

import { ArrowRight } from 'lucide-react';
import { Button, Card, CardContent } from '@/components/ui';

export function GenderBannerSection() {
  const categories = [
    {
      id: 'men',
      title: 'Men Collection',
      subtitle: 'Gaya kasual & formal minimalis terkini',
      cta: 'Jelajahi Pria',
      href: '/products?gender=men',
      image: 'https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_800/Type2_Hoodie-2_karjth', 
    },
    {
      id: 'women',
      title: 'Women Collection',
      subtitle: 'Sentuhan elegan & tren fesyen modern',
      cta: 'Jelajahi Wanita',
      href: '/products?gender=women',
      image: 'https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_800/Type_1_T-Shirt-4_bnwdho',
    },
  ];

  return (
    <section className="">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {categories.map((category) => (
          <Card 
            key={category.id} 
            className="relative h-[350px] sm:h-[90vh] overflow-hidden rounded-none group ring-0 bg-muted/30"
          >
            <CardContent className="relative p-0 h-full w-full overflow-hidden">
              {/* Gambar Latar Belakang */}
              <Image
                src={category.image || "/TidakAdaGambar.png"}
                alt={category.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                priority
              />

              {/* Lapisan Hitam Transparan / Overlay (Memanfaatkan CSS Variable Global) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

              {/* Konten Teks & Tombol */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 text-white z-10 space-y-3">
                <div className="space-y-1 transform transition-transform duration-500 group-hover:-translate-y-1">
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-light text-gray-200/90 max-w-xs leading-relaxed">
                    {category.subtitle}
                  </p>
                </div>

                {/* Tombol Shadcn UI */}
                <div className="pt-2">
                  <Button
                    asChild
                    size="lg"
                    className="h-11 px-6 font-bold text-xs uppercase tracking-wider bg-background !text-primary hover:bg-primary hover:!text-primary-foreground border border-transparent shadow-lg transition-all duration-300 active:scale-95 group/btn"
                  >
                    <Link href={category.href}>
                      {category.cta}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}