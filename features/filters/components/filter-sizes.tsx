'use client';

import { Button } from '@/components/ui'; //Butuh Components dari Shadcn UI

interface FilterSizesProps {
  selectedSizes: string[];
  onChange: (size: string) => void;
}

export function FilterSizes({ selectedSizes, onChange }: FilterSizesProps) {
  const SIZES = ['S', 'M', 'L', 'XL'];

  return (
    <div>
      <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Ukuran Pakaian</label>
      <div className="grid grid-cols-4 gap-2 mt-2">
        {SIZES.map((size) => {
          const isSelected = selectedSizes.includes(size);
          return (
            <Button
              key={size}
              type="button"
              variant={isSelected ? 'default' : 'outline'}
              size="sm"
              onClick={() => onChange(size)}
              className={`h-9 font-semibold !text-xs rounded-lg transition-all ${
                !isSelected && 'border-border bg-muted/20 hover:bg-accent text-muted-foreground hover:text-foreground'
              }`}
            >
              {size}
            </Button>
          );
        })}
      </div>
    </div>
  );
}