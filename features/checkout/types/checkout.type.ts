import { Address } from '@/models/address.model';
import { Order, ShippingMethod } from '@/models/order.model';


export interface CheckoutState {
  step: 'address' | 'shipping' | 'payment' | 'confirmation';
  address?: Address;
  shippingMethod?: ShippingMethod;
  paymentMethod?: 'VA' | 'QRIS';
  order?: Order;
}