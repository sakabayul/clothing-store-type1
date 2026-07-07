import { UserAddress } from './user.model';

export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  size: string;  // Dikeluarkan dari nested object agar flat dan mudah diakses
  color: string; // Dikeluarkan dari nested object
  price: number;        // Harga net saat dibeli (bisa harga diskon)
  originalPrice?: number; // Harga sebelum diskon (untuk laporan performa marketing)
  quantity: number;
}

export interface ShippingMethod {
  id: string;
  name: string; // Contoh: "JNE Regular", "GoSend Instant"
  price: number;
}

export interface Order {
  id: string; 
  userId: string; 
  invoiceNumber: string; 
  status: OrderStatus;
  
  // FINANSIAL & KALKULASI CLEAR (Menghindari kerancuan data)
  subtotal: number;       // Total harga semua barang
  shippingCost: number;   // Biaya ongkir aktual
  total: number;          // Nominal akhir yang wajib dibayar (subtotal + shippingCost)

  // SNAPSHOT ALAMAT (Data statis agar riwayat pesanan aman selamanya)
  shippingAddress: {
    label: string;
    receiverName: string;
    phone: string;
    fullAddress: string;
    postalCode: string;
    // Menyimpan ID wilayah cadangan untuk kebutuhan audit logistik
    provinceId: string;
    cityId: string;
    districtId: string;
    subdistrictId: string;
    notes?: string;
  };

  // LOGISTIK PENGIRIMAN
  shippingMethod: ShippingMethod;
  shippingInfo?: {
    courierCode: string;   // Contoh: "jne", "sicepat"
    receiptNumber: string; // Nomor Resi
    shippedAt?: string;    // Waktu keberangkatan barang
  };

  items: OrderItem[];
  paymentMethod: 'VA' | 'QRIS';
  paymentInstruction?: string;
  createdAt: string;
  updatedAt?: string;
}

// State Checkout di Zustand tetap dipertahankan karena sudah sangat bagus
export interface CheckoutState {
  step: 'address' | 'shipping' | 'payment' | 'confirmation';
  address?: UserAddress; // Menggunakan UserAddress asli (dinamis) selama proses memilih alamat
  shippingMethod?: ShippingMethod;
  paymentMethod?: 'VA' | 'QRIS';
  order?: Order;
}