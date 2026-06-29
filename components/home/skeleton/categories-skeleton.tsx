import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui';

export function CategoriesSkeleton() {
  const skeletonItems = Array.from({ length: 6 });

  return (
    <section className="mt-10">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        
        {/* Header Skeleton */}
        <div className="flex items-end justify-between mb-8">
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4 rounded-md bg-muted-foreground/60" />
              <Skeleton className="h-4 w-28 bg-muted-foreground/60" />
            </div>
            <Skeleton className="h-8 w-64 md:w-80 bg-muted-foreground/80" />
          </div>
          {/* Tombol Tiruan Navigasi */}
          <div className="hidden md:flex items-center gap-2 h-10 w-20">
            <Skeleton className="h-9 w-9 rounded-full bg-muted-foreground/40" />
            <Skeleton className="h-9 w-9 rounded-full bg-muted-foreground/40" />
          </div>
        </div>

        {/* Grid Meniru Lebar Kolom Carousel agar Mulus */}
        <div className="flex gap-4 overflow-hidden select-none">
          {skeletonItems.map((_, index) => (
            <div 
              key={index} 
              className="w-full shrink-0 basis-[calc(50%-8px)] sm:basis-[calc(33.333%-11px)] md:basis-[calc(25%-12px)] lg:basis-[calc(16.666%-14px)]"
            >
              <Card className="relative h-44 rounded-xl overflow-hidden border border-border/40 bg-muted-foreground/50 p-4 flex flex-col justify-end">
                <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
                <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                  <Skeleton className="h-4 w-2/3 bg-muted-foreground/40 dark:bg-muted-foreground/40" />
                  <Skeleton className="h-6 w-6 rounded-full shrink-0 bg-muted-foreground/30 dark:bg-muted-foreground/30" />
                </div>
              </Card>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}