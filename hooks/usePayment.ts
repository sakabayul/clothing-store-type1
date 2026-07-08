import { useQuery } from '@tanstack/react-query';
import { findUserPayment } from '@/services/payment.service';


export function useUserPayment() {
  return useQuery({
    queryKey: ['user-payment'],
    queryFn: () => findUserPayment(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}