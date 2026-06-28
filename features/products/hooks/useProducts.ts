import { ProductFilterParams } from '../types/product.type';
import { fetchTopDiscountProducts } from '../services/product.service';
import { useQuery, useInfiniteQuery  } from '@tanstack/react-query';
import { fetchProductsLimit, fetchProductsInfinite, fetchProductsByIds } from '../services/product.service';

export function useProductsByIds(ids: string[]) {
  return useQuery({
    queryKey: ['products', ids],
    queryFn: () => fetchProductsByIds(ids),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    enabled: ids.length > 0,
  });
}

export function useProductsLimit(limit?: number) {
  return useQuery({
    queryKey: ['products', 'limit', limit],
    queryFn: () => fetchProductsLimit(limit),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

export function useProductsInfinite(filters?: ProductFilterParams) {
  return useInfiniteQuery({
    queryKey: ['products', 'infinite', filters],
    queryFn: ({ pageParam }) => fetchProductsInfinite(pageParam, 8, filters),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

export function useTopDiscountProducts(limit = 4) {
  return useQuery({
    queryKey: ['products', 'top-discount', limit],
    queryFn: () => fetchTopDiscountProducts(limit),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}