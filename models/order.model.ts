export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  variant: {
    size: string;
    color: string;
  };
  price: number;
  quantity: number;
}

export interface Order {
  id: string; // ID Transaksi / Invoice
  userId: string; // <- pemilik order
  invoiceNumber: string; // Contoh: INV/20260702/ZRA/0021
  createdAt: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: {
    receiverName: string;
    phone: string;
    fullAddress: string;
  };
  shippingInfo?: {
    courier: string;
    receiptNumber: string; // Nomor Resi
  };
  items: OrderItem[];
}