'use client';

import { Checkbox } from '@/components/ui'; //Butuh Components dari Shadcn UI

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
}

interface FilterCategoriesProps {
  categories: CategoryItem[];
  selectedSlugs: string[];
  onChange: (slug: string) => void;
}

export function FilterCategories({ categories, selectedSlugs, onChange }: FilterCategoriesProps) {
  if (categories.length === 0) return null;

  return (
    <div>
      <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Kategori</label>
      <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 mt-2">
        {categories.map((cat) => {
          const isChecked = selectedSlugs.includes(cat.slug);
          return (
            <div key={cat.id} className="flex items-center space-x-2.5">
              <Checkbox
                id={`cat-${cat.id}`}
                checked={isChecked}
                onCheckedChange={() => onChange(cat.slug)}
              />
              <label
                htmlFor={`cat-${cat.id}`}
                className={`text-sm leading-none cursor-pointer transition-colors select-none ${
                  isChecked ? 'font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat.name}
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}