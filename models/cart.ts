/**
 * Cart Model
 * Defines cart-related types and interfaces
 */

export interface CartItem {
  id: string; // product id
  name: string;
  image: string;
  price: number;
  discountPrice?: number;
  color: string;
  size: string;
  quantity: number;
  maxStock: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  subtotal: number;
  discount: number;
}
