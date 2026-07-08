import categoriesData from '@/data/categories.json';

import { Categories } from '@/models';



// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCategories(): Promise<Categories[]> {
  await delay(200);
  return categoriesData as unknown as Categories[];
}