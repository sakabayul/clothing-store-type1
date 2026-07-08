import { useQuery } from '@tanstack/react-query';
import { findUserOrders } from '@/services/order.service';


export function useUserOrder() {
  return useQuery({
    queryKey: ['user-order'],
    queryFn: () => findUserOrders(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}