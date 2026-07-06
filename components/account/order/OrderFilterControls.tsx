'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface OrderFilterControlsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function OrderFilterControls({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
}: OrderFilterControlsProps) {
  return (
    <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full md:w-auto">
        <TabsList className="bg-muted w-full md:w-[480px] px-2 py-6">
          <TabsTrigger value="all" className="text-xs font-semibold p-4">Semua</TabsTrigger>
          <TabsTrigger value="ongoing" className="text-xs font-semibold p-4">Berjalan</TabsTrigger>
          <TabsTrigger value="completed" className="text-xs font-semibold p-4">Selesai</TabsTrigger>
          <TabsTrigger value="cancelled" className="text-xs font-semibold p-4">Batal</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Input Pencarian dengan Label Aksesibilitas */}
      <div className="relative w-full md:w-72">
        <label htmlFor="order-search" className="sr-only">Cari nomor invoice atau nama produk</label>
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <Input 
          id="order-search"
          placeholder="Cari nomor invoice / produk..." 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-10 border-border/80 text-xs focus-visible:ring-primary/20"
        />
      </div>
    </div>
  );
}