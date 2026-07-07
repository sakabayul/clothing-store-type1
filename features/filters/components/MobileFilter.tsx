import {
  Button, Sheet, SheetContent, SheetHeader, SheetTitle,
  SheetTrigger,
} from '@/components/ui';

import { Filter } from 'lucide-react';
import { ProductFilter } from '@/features/filters';


export function MobileFilter() {
  return (
    <div className="lg:hidden flex items-center w-full sm:w-auto">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="w-full sm:w-auto gap-2 font-medium h-10 border-border bg-card">
            <Filter className="h-4 w-4 text-muted-foreground" />
            Filter & Urutkan
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] sm:w-[360px] overflow-y-auto bg-background p-0 pt-4">
          <SheetHeader className="px-5 text-left pb-2">
            <SheetTitle className="text-base font-bold">Sesuaikan Pencarian</SheetTitle>
          </SheetHeader>
          <div className="px-1">
            {/* FILTER (Tanpa Props State Lagi) */}
            <ProductFilter />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
