/**
 * Category Query Hooks
 * TanStack Query hooks for category data fetching
 */

import { useQuery } from '@tanstack/react-query';
import type { Category } from '@/models';
import categoriesData from '@/data/categories.json';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchCategories(): Promise<Category[]> {
  await delay(200);
  return categoriesData as unknown as Category[];
}

async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  await delay(200);
  return (categoriesData as unknown as Category[]).find((c) => c.slug === slug) || null;
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });
}

export function useCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: ['categories', slug],
    queryFn: () => fetchCategoryBySlug(slug),
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    enabled: !!slug,
  });
}
