'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shirt } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';

import { Card } from '@/components/ui';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel'; // 👈 Import primitive Shadcn
import { useCategories } from '@/hooks';
import { CategoriesSkeleton } from './skeleton/categories-skeleton';

export function CategoriesSection() {
  const { data: categories = [], isLoading } = useCategories();

  if (isLoading) {
    return <CategoriesSkeleton />;
  }

  return (
    <section className="mt-17 md:mt-10">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        
        {/* Carousel Wrapper - Diperlukan agar tombol navigasi merujuk ke kontainer ini */}
        <Carousel
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnInteraction: false,
            }),
          ]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          {/* Section Header dengan Navigasi Terintegrasi */}
          <div className="flex items-end justify-between mb-8">
            <div className="text-left space-y-1">
              <div className="flex items-center gap-2 text-primary font-semibold text-xs tracking-wider uppercase">
                <Shirt className="h-4 w-4" />
                Eksplorasi Mode
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                Belanja Berdasarkan Kategori
              </h2>
            </div>

            {/* Tombol Navigasi Desktop ditaruh di pojok kanan atas agar clean */}
            <div className="hidden md:flex items-center gap-2 relative h-10 w-20">
              <CarouselPrevious className="static translate-y-0 h-9 w-9 border-border bg-background hover:bg-muted" />
              <CarouselNext className="static translate-y-0 h-9 w-9 border-border bg-background hover:bg-muted" />
            </div>
          </div>

          {/* Carousel Content Constraint (1 Baris Saja) */}
          <CarouselContent className="-ml-4">
            {categories.map((cat) => (
              <CarouselItem 
                key={cat.id} 
                className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6" // 👈 Mengunci jumlah kolom responsif per baris
              >
                <Link href={`/products?categories=${cat.slug}`} className="group block">
                  <Card className="relative h-44 overflow-hidden border border-border bg-card transition-all duration-300 shadow-sm hover:shadow-md hover:border-muted-foreground/20 cursor-pointer">
                    
                    {/* Visual Background (Image) */}
                    {cat.image ? (
                      <div className="absolute inset-0 w-full h-full bg-muted">
                        <Image
                          src={cat.image || "/TidakAdaGambar.png"}
                          alt={cat.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-muted flex items-center justify-center text-muted-foreground" />
                    )}

                    {/* UI Overlay Scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300" />

                    {/* Content Container (Bottom Aligned) */}
                    <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col justify-end">
                      <div className="flex items-center justify-between gap-2 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="text-sm font-bold text-white tracking-wide drop-shadow-sm truncate">
                          {cat.name}
                        </span>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 group-hover:bg-primary transition-all duration-300">
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>

                  </Card>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

      </div>
    </section>
  );
}