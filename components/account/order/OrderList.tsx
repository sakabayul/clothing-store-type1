'use client';

import { Order } from '@/models/order.model';
import { OrderCard } from './OrderCard';
import { OrderEmptyState } from './OrderEmptyState';
import { useState, useMemo } from 'react';
import { OrderFilterControls } from './OrderFilterControls';

interface OrderListProps {
  initialOrders?: Order[];
}

export function OrderList({ initialOrders = [] }: OrderListProps) {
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
      {filteredOrders.length === 0 ? (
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