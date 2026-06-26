'use client';

import React from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import type { ProductFilterParams } from '@/models';

interface ProductFilterProps {
  filters: ProductFilterParams;
  onFilterChange: (filters: ProductFilterParams) => void;
  categories: Array<{ id: string; name: string; slug: string }>;
  maxPrice?: number;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({ 
  filters, 
  onFilterChange, 
  categories, 
  maxPrice = 500000 
}) => {
  
  // Menangani rentang harga gabungan (Min & Max sekaligus menggunakan Dual-Thumb Slider)
  const handlePriceRangeChange = (values: number[]) => {
    onFilterChange({
      ...filters,
      minPrice: values[0],
      maxPrice: values[1],
      page: 1,
    });
  };

  const handleCategoryChange = (categorySlug: string) => {
    const newCategories = filters.categories?.includes(categorySlug)
      ? filters.categories.filter((slug) => slug !== categorySlug)
      : [...(filters.categories || []), categorySlug];

    onFilterChange({
      ...filters,
      categories: newCategories,
      page: 1,
    });
  };

  const handleSizeChange = (size: string) => {
    const newSizes = filters.sizes?.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...(filters.sizes || []), size];

    onFilterChange({
      ...filters,
      sizes: newSizes,
      page: 1,
    });
  };

  const handleSortChange = (sortBy: string) => {
    onFilterChange({
      ...filters,
      sortBy: sortBy === 'all' ? undefined : sortBy,
      page: 1,
    });
  };

  const handleReset = () => {
    onFilterChange({
      search: '',
      categories: [],
      minPrice: undefined,
      maxPrice: undefined,
      sizes: [],
      sortBy: undefined,
      page: 1,
    });
  };

  const currentMinPrice = filters.minPrice ?? 0;
  const currentMaxPrice = filters.maxPrice ?? maxPrice;

  return (
    <div className="space-y-4 p-5">
      
      {/* Title Header */}
      <div className="flex items-center gap-2 pb-1">
        <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-base font-bold tracking-tight text-foreground">Filter Produk</h2>
      </div>

      <Separator className="bg-border/60" />

      {/* 1. Search Section */}
      <div className="space-y-2 w-full text-foreground bg-background">
        <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
          Cari Produk
        </label>
        
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            placeholder="Ketik nama pakaian..."
            defaultValue={filters.search || ''}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value, page: 1 })}
            className="pl-9 h-10"
          />
        </div>
      </div>

      <Separator className="bg-border/60" />

      {/* 2. Sort Section */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Urutkan</label>
        <Select 
          value={filters.sortBy || 'all'} 
          onValueChange={handleSortChange}
        >
          <SelectTrigger className="h-9 w-full bg-muted/40 border-border text-sm focus:ring-primary">
            <SelectValue placeholder="Pilih Urutan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Produk</SelectItem>
            <SelectItem value="newest">Terbaru</SelectItem>
            <SelectItem value="popular">Terpopuler</SelectItem>
            <SelectItem value="price_asc">Harga: Rendah ke Tinggi</SelectItem>
            <SelectItem value="price_desc">Harga: Tinggi ke Rendah</SelectItem>
            <SelectItem value="rating">Rating Tertinggi</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator className="bg-border/60" />

      {/* 3. Price Range (Dual Thumb Slider Integration) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Rentang Harga</label>
        </div>
        
        {/* Menggunakan Slider Komponen Shadcn asli dengan 2 thumb */}
        <Slider
          min={0}
          max={maxPrice}
          step={10000}
          value={[currentMinPrice, currentMaxPrice]}
          onValueChange={handlePriceRangeChange}
          className="py-2"
        />
        
        {/* Label Harga yang Indah */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col rounded-md border border-border bg-muted/30 px-2.5 py-1 text-center w-1/2">
            <span className="text-[10px] uppercase text-muted-foreground font-medium">Min</span>
            <span className="text-xs font-bold text-foreground">Rp {currentMinPrice.toLocaleString('id')}</span>
          </div>
          <div className="text-muted-foreground text-xs font-light">—</div>
          <div className="flex flex-col rounded-md border border-border bg-muted/30 px-2.5 py-1 text-center w-1/2">
            <span className="text-[10px] uppercase text-muted-foreground font-medium">Max</span>
            <span className="text-xs font-bold text-foreground">Rp {currentMaxPrice.toLocaleString('id')}</span>
          </div>
        </div>
      </div>

      <Separator className="bg-border/60" />

      {/* 4. Categories Section */}
      {categories.length > 0 && (
        <div className="space-y-3">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Kategori</label>
          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            {categories.map((cat) => {
              const isChecked = filters.categories?.includes(cat.slug) || false;
              return (
                <div key={cat.id} className="flex items-center space-x-2.5">
                  <Checkbox
                    id={`cat-${cat.id}`}
                    checked={isChecked}
                    onCheckedChange={() => handleCategoryChange(cat.slug)}
                    className="border-border data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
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
      )}

      <Separator className="bg-border/60" />

      {/* 5. Sizes Section */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Ukuran Pakaian</label>
        <div className="grid grid-cols-4 gap-2">
          {['S', 'M', 'L', 'XL'].map((size) => {
            const isSelected = filters.sizes?.includes(size);
            return (
              <Button
                key={size}
                type="button"
                variant={isSelected ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleSizeChange(size)}
                className={`h-9 font-semibold text-xs rounded-lg transition-all ${
                  !isSelected && 'border-border bg-muted/20 hover:bg-accent text-muted-foreground hover:text-foreground'
                }`}
              >
                {size}
              </Button>
            );
          })}
        </div>
      </div>

      <Separator className="bg-border/60" />

      {/* 6. Reset Button */}
      <Button
        type="button"
        variant="ghost"
        onClick={handleReset}
        className="w-full h-9 gap-2 text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Bersihkan Filter
      </Button>
    </div>
  );
};