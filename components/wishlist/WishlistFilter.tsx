'use client';

import { SlidersHorizontal, Users, Mars, Venus } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Separator } from '@/components/ui/separator';

interface WishlistFilterProps {
  gender: string;
  setGender: (val: string) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
}

export function WishlistFilter({ gender, setGender, sortBy, setSortBy }: WishlistFilterProps) {
  return (
    <div className="space-y-5 p-5 bg-card rounded-2xl border border-border/60 shadow-sm text-foreground">
      {/* Title */}
      <div className="flex items-center gap-2 pb-1">
        <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-base font-bold tracking-tight">Filter Wishlist</h2>
      </div>
      
      <Separator className="bg-border/60" />

      {/* Gender Filter (Segmented Control) */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80">Gender</h3>
        <ToggleGroup
          type="single"
          value={gender}
          onValueChange={(val) => val && setGender(val)}
          className="grid grid-cols-3 gap-1 bg-muted/60 p-1 w-full"
        >
          <ToggleGroupItem value="all" className="text-xs font-semibold h-8 transition-all data-[state=on]:bg-background data-[state=on]:shadow-sm">
            <Users className="h-3.5 w-3.5 mr-1" />
          </ToggleGroupItem>
          <ToggleGroupItem value="men" className="text-xs font-semibold h-8 transition-all data-[state=on]:bg-background data-[state=on]:shadow-sm">
            <Mars className="h-3.5 w-3.5 mr-1 text-blue-500" />
          </ToggleGroupItem>
          <ToggleGroupItem value="women" className="text-xs font-semibold h-8 transition-all data-[state=on]:bg-background data-[state=on]:shadow-sm">
            <Venus className="h-3.5 w-3.5 mr-1 text-pink-500" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <Separator className="bg-border/60" />

      {/* Sort Filter */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80">Urutkan</h3>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full h-10 border-border/80 text-xs font-medium">
            <SelectValue placeholder="Pilih urutan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Terbaru Disimpan</SelectItem>
            <SelectItem value="price_asc">Harga: Rendah ke Tinggi</SelectItem>
            <SelectItem value="price_desc">Harga: Tinggi ke Rendah</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}