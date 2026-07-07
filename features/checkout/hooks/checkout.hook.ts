import { useQuery } from '@tanstack/react-query';
import { ShippingMethod } from '@/models/order.model';
import shippingMethodsData from '@/data/shippingMethods.json';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchShippingMethods(): Promise<ShippingMethod[]> {
  await delay(200);
  return shippingMethodsData;
}

export function useShippingMethods() {
  return useQuery({
    queryKey: ['shipping-methods'],
    queryFn: fetchShippingMethods,
    staleTime: 1 * 60 * 60 * 1000, // 1 hour
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
  });
}
