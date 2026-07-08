'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input, Button } from '@/components/ui'; // Pastikan Button diimport dari Shadcn

interface FilterSearchProps {
  value: string;
  onChange: (val: string) => void;
}

export function FilterSearch({ value, onChange }: FilterSearchProps) {
  const [localValue, setLocalValue] = useState(value);

  // Sinkronisasi jika state URL luar di-reset (misal tombol "Bersihkan Filter" diklik)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocalValue(value);
  }, [value]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Mencegah reload halaman penuh (full page reload)
    onChange(localValue.trim()); // Kirim data bersih ke fungsi parent updateURL
  };

  return (
    // Bungkus dengan tag <form> agar tombol 'Enter' pada keyboard HP otomatis memicu pencarian
    <form onSubmit={handleSubmit} className="space-y-2 w-full text-foreground bg-background">
      <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
        Cari Produk
      </label>
      
      <div className="flex w-full items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            placeholder="Ketik nama pakaian..."
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            className="pl-9 h-10 border-border/80 text-sm focus-visible:ring-primary/20"
          />
        </div>
        
        <Button 
          type="submit" 
          size="sm"
          className="h-10 px-4 font-bold !text-xs uppercase tracking-wider shadow-sm shrink-0"
        >
          Cari
        </Button>
      </div>
    </form>
  );
}