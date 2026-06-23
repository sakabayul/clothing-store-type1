/**
 * Product Query Hooks
 * TanStack Query hooks for product data fetching with caching
 */

import { useQuery } from '@tanstack/react-query';
import type { Product, ProductFilterParams } from '@/models';
import productsData from '@/data/products.json';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchProducts(filters?: ProductFilterParams): Promise<Product[]> {
  await delay(300); // Simulate API response time

  let filtered: Product[] = (productsData as unknown as Product[]).map((p) => ({
    ...p,
    sizes: p.sizes.map((s) => ({ size: s.size as 'S' | 'M' | 'L' | 'XL' })),
  }));

  if (filters?.search) {
    const searchTerm = filters.search.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm),
    );
  }

  if (filters?.categories && filters.categories.length > 0) {
    filtered = filtered.filter((product) =>
      product.categories.some((cat) => filters.categories!.includes(cat)),
    );
  }

  if (filters?.minPrice !== undefined) {
    filtered = filtered.filter((product) => (product.discountPrice || product.price) >= filters.minPrice!);
  }

  if (filters?.maxPrice !== undefined) {
    filtered = filtered.filter((product) => (product.discountPrice || product.price) <= filters.maxPrice!);
  }

  if (filters?.sizes && filters.sizes.length > 0) {
    filtered = filtered.filter((product) =>
      product.sizes.some((size) => filters.sizes!.includes(size.size)),
    );
  }

  if (filters?.minRating !== undefined) {
    filtered = filtered.filter((product) => product.rating >= filters.minRating!);
  }

  // Sorting
  if (filters?.sortBy) {
    switch (filters.sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        break;
      case 'price_desc':
        filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        // In real app, would be based on popularity score
        filtered.sort(() => Math.random() - 0.5);
        break;
      case 'newest':
      default:
        // Keep original order or reverse for newest first
        break;
    }
  }

  // Pagination
  const page = filters?.page || 1;
  const limit = filters?.limit || 12;
  const start = (page - 1) * limit;
  const end = start + limit;

  return filtered.slice(start, end);
}

async function fetchProductById(id: string): Promise<Product | null> {
  await delay(300);
  const product = (productsData as unknown as Product[]).find((p) => p.id === id);
  if (!product) return null;
  return {
    ...product,
    sizes: product.sizes.map((s) => ({ size: s.size as 'S' | 'M' | 'L' | 'XL' })),
  };
}

async function fetchProductsByIds(ids: string[]): Promise<Product[]> {
  await delay(300);
  return (productsData as unknown as Product[])
    .filter((p) => ids.includes(p.id))
    .map((p) => ({
      ...p,
      sizes: p.sizes.map((s) => ({ size: s.size as 'S' | 'M' | 'L' | 'XL' })),
    }));
}

export function useProducts(filters?: ProductFilterParams) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}

export function useProductById(id: string) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => fetchProductById(id),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 20 * 60 * 1000, // 20 minutes
    enabled: !!id, // Only run query if id exists
  });
}

export function useProductsByIds(ids: string[]) {
  return useQuery({
    queryKey: ['products', ids],
    queryFn: () => fetchProductsByIds(ids),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: ids.length > 0,
  });
}
