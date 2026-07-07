import { Order, ShippingMethod } from '@/models/order.model';

import { AddressFormValues } from '../schemas/checkout.schema';

export interface CheckoutState {
  step: 'address' | 'shipping' | 'payment' | 'confirmation';
  address?: AddressFormValues;
  shippingMethod?: ShippingMethod;
  paymentMethod?: 'VA' | 'QRIS';
  order?: Order;
}