import type { OrderItem } from '@/models/order.model';

export interface Cart {
  items: OrderItem[];
  total: number;
  subtotal: number;
  discount: number;
}
