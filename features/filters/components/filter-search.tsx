'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui'; //Butuh Components dari Shadcn UI


interface FilterSearchProps {
  value: string;
  onChange: (val: string) => void;
}

export function FilterSearch({ value, onChange }: FilterSearchProps) {
  return (
    <div className="space-y-2 w-full text-foreground bg-background">
      <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
        Cari Produk
      </label>
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          type="text"
          placeholder="Ketik nama pakaian..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-9 h-10"
        />
      </div>
    </div>
  );
}