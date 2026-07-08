'use client';

import { Loader2 } from 'lucide-react';
import { OrderCard } from './OrderCard';
import { OrderEmptyState } from './OrderEmptyState';
import { useState, useMemo } from 'react';
import { OrderFilterControls } from './OrderFilterControls';
import { useUserOrder } from '@/hooks/useOrder';


export function OrderList() {
  const { data: initialOrders = [], isLoading } = useUserOrder();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // ⚡ MESIN FILTER DAFTAR PESANAN TEROPTIMASI
  const filteredOrders = useMemo(() => {
    return initialOrders.filter((order) => {
      // 1. Kondisi Filter Tab Kategori
      if (activeTab === 'ongoing' && ['DELIVERED', 'CANCELLED'].includes(order.status)) return false;
      if (activeTab === 'completed' && order.status !== 'DELIVERED') return false;
      if (activeTab === 'cancelled' && order.status !== 'CANCELLED') return false;

      // 2. Kondisi Filter Input Teks Pencarian
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchInvoice = order.invoiceNumber.toLowerCase().includes(query);
        const matchProduct = order.items.some((item) => item.name.toLowerCase().includes(query));
        return matchInvoice || matchProduct;
      }

      return true;
    });
  }, [initialOrders, activeTab, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Panel Kontrol Atas */}
      <OrderFilterControls 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Output Render Utama Kondisional */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-2 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs font-medium">Memuat pesanan...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <OrderEmptyState />
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}