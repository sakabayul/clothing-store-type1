import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '../services/filter.service';


export function useFilterCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });
}