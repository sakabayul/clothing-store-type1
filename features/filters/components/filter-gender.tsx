'use client';

import { Users, Mars, Venus } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui';

interface FilterGenderProps {
  value: string; // 'all' | 'men' | 'women'
  onChange: (value: string) => void;
}

export function FilterGender({ value, onChange }: FilterGenderProps) {
  return (
    <div className="space-y-2">
      {/* Label Sub-Filter */}
      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/90">
        Gender
      </h3>

      {/* Segmented Control menggunakan Shadcn ToggleGroup */}
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(val) => {
          // Cegah toggle menjadi kosong saat diklik ulang (tetap pertahankan nilai jika diklik lagi)
          if (val) onChange(val);
        }}
        className="grid grid-cols-3 gap-1 bg-muted/60 p-1 rounded-xl w-full"
      >
        <ToggleGroupItem
          value="all"
          className="text-xs font-semibold h-8 rounded-lg transition-all data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm text-muted-foreground"
        >
          <Users className="h-3.5 w-3.5 mr-1 shrink-0" />
        </ToggleGroupItem>

        <ToggleGroupItem
          value="men"
          className="text-xs font-semibold h-8 rounded-lg transition-all data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm text-muted-foreground"
        >
          <Mars className="h-3.5 w-3.5 mr-1 shrink-0 text-blue-500" />
        </ToggleGroupItem>

        <ToggleGroupItem
          value="women"
          className="text-xs font-semibold h-8 rounded-lg transition-all data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm text-muted-foreground"
        >
          <Venus className="h-3.5 w-3.5 mr-1 shrink-0 text-pink-500" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}