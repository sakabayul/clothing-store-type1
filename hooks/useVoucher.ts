import { useQuery } from '@tanstack/react-query';
import { getVoucher } from '@/services/voucher.service';


export function useUserVoucher() {
  return useQuery({
    queryKey: ['user-voucher'],
    queryFn: () => getVoucher(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}