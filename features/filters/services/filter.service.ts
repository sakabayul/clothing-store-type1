import { Category } from "../types/filter.type";
import categoriesData from '@/data/categories.json';


const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCategories(): Promise<Category[]> {
  await delay(200);
  return categoriesData as unknown as Category[];
}