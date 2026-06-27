'use client';

import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui'; //Butuh Components dari Shadcn UI

interface FilterSortProps {
  value: string;
  onChange: (val: string) => void;
}

export function FilterSort({ value, onChange }: FilterSortProps) {
  const sortOptions = [
    {
      label: "Semua Produk",
      value: "all",
    },
    {
      label: "Terbaru",
      value: "newest",
    },
    {
      label: "Terpopuler",
      value: "popular",
    },
    {
      label: "Harga: Rendah ke Tinggi",
      value: "price_asc",
    },
    {
      label: "Harga: Tinggi ke Rendah",
      value: "price_desc",
    },
    {
      label: "Rating Tertinggi",
      value: "rating",
    },
  ];

  return (
    <div>
      <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Urutkan</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-9 w-full bg-muted/40 border-border !text-sm focus:ring-primary">
          <SelectValue placeholder="Pilih Urutan" />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}