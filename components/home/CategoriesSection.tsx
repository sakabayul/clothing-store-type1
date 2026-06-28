'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shirt } from 'lucide-react';
import { Card } from '@/components/ui';
import { useCategories } from '@/hooks';
import { CategoriesSkeleton } from './skeleton/categories-skeleton'; // 👈 Import skeleton baru

export function CategoriesSection() {
  // Ambil flag isLoading dari custom hook Anda
  const { data: categories = [], isLoading } = useCategories();

  // 🌟 UX Improvement: Tampilkan skeleton jika data sedang diambil
  if (isLoading) {
    return <CategoriesSkeleton />;
  }

  return (
    <section>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        
        {/* Section Header */}
        <div className="mb-8 text-left space-y-1">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs tracking-wider uppercase">
            <Shirt className="h-4 w-4" />
            Eksplorasi Mode
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Belanja Berdasarkan Kategori
          </h2>
        </div>

        {/* Categories Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/products?categories=${cat.slug}`} className="group block">
              <Card className="relative h-44 rounded-xl overflow-hidden border border-border bg-card transition-all duration-300 shadow-sm hover:shadow-md hover:border-muted-foreground/20 cursor-pointer">
                
                {/* Visual Background (Image) */}
                {cat.image ? (
                  <div className="absolute inset-0 w-full h-full bg-muted">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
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
          ))}
        </div>
      </div>
    </section>
  );
}