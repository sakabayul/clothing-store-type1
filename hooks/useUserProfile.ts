import { useQuery } from '@tanstack/react-query';
import { getUserProfile } from '@/services/user.service';


export function useUserProfile() {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: () => getUserProfile(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}