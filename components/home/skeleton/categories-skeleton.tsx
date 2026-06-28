import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui';

export function CategoriesSkeleton() {
  // Membuat array tiruan berisi 6 elemen untuk merepresentasikan kolom grid desktop
  const skeletonItems = Array.from({ length: 6 });

  return (
    <section>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        
        {/* Section Header Skeleton */}
        <div className="mb-8 text-left space-y-2">
          {/* Badge Atas */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-md bg-muted-foreground/60" />
            <Skeleton className="h-4 w-28 bg-muted-foreground/60" />
          </div>
          {/* Judul Utama */}
          <Skeleton className="h-8 w-64 md:w-80 bg-muted-foreground/80" />
        </div>

        {/* Categories Grid Layout Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {skeletonItems.map((_, index) => (
            <Card 
              key={index} 
              className="relative h-44 rounded-xl overflow-hidden border border-border/40 bg-muted p-4 flex flex-col justify-end"
            >
              {/* Gambar / Background Skeleton Animasi Shimmer */}
              <Skeleton className="absolute inset-0 h-full w-full rounded-none" />

              {/* Teks Kategori di Area Bawah (Disimulasikan di atas scrim overlay) */}
              <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                {/* Simulasi Teks Judul Kategori */}
                <Skeleton className="h-4 w-2/3 bg-muted-foreground/40 dark:bg-muted-foreground/40 invert-0" />
                {/* Simulasi Tombol Bulat ArrowRight */}
                <Skeleton className="h-6 w-6 rounded-full shrink-0 bg-muted-foreground/30 dark:bg-muted-foreground/30" />
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}