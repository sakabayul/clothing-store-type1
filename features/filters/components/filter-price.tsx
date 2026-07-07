'use client';

import React from 'react';
import { Slider } from '@/components/ui'; //Butuh Components dari Shadcn UI


interface FilterPriceProps {
  minPrice: number;
  maxPrice: number;
  limitMaxPrice: number;
  onCommit: (values: number[]) => void;
}

export function FilterPrice({ minPrice, maxPrice, limitMaxPrice, onCommit }: FilterPriceProps) {
  const [localPrice, setLocalPrice] = React.useState<number[]>([minPrice, maxPrice]);

  // Sinkronisasi jika trigger reset dari luar ditekan
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocalPrice([minPrice, maxPrice]);
  }, [minPrice, maxPrice]);

  return (
    <div className="space-y-4">
      <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Rentang Harga</label>
      <Slider
        min={0}
        max={limitMaxPrice}
        step={10000}
        value={localPrice}
        onValueChange={setLocalPrice}
        onValueCommit={onCommit}
        className="py-2 mt-2"
      />
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex flex-col rounded-md border border-border bg-muted/30 px-2.5 py-1 text-center w-1/2">
          <span className="text-[10px] uppercase text-muted-foreground font-medium">Min</span>
          <span className="text-xs font-bold text-foreground">Rp {localPrice[0].toLocaleString('id')}</span>
        </div>
        <div className="text-muted-foreground text-xs font-light">—</div>
        <div className="flex flex-col rounded-md border border-border bg-muted/30 px-2.5 py-1 text-center w-1/2">
          <span className="text-[10px] uppercase text-muted-foreground font-medium">Max</span>
          <span className="text-xs font-bold text-foreground">Rp {localPrice[1].toLocaleString('id')}</span>
        </div>
      </div>
    </div>
  );
}