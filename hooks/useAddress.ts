import { useQuery } from '@tanstack/react-query';
import { findUserAddresses } from '@/services/user.service';


export function useUserAddress() {
  return useQuery({
    queryKey: ['user-address'],
    queryFn: () => findUserAddresses(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}